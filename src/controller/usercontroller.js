import { User } from "../Models/usermodel.js";
import jwt from "jsonwebtoken"
const registeruser=async(req,res)=>{
    try{
        const{username,role,email,password}=req.body;
        if(!username){
           return res.status(400).json({message:"UserName is an required field"})
        }
        if(!email){
            return res.status(400).json({message:"Email is an required field it cannot be empty"})
        }
        if(!password){
            return res.status(400).json({message:"The password fiels is an required field"})
        }
        if(!role){
            return res.status(400).json({message:"Role is an required field"})
        }else if(role !== "faculty" && role !== "student"){
            return res.status(400).json({message:"Role must be either student or faculty no other roles are allowed"})
        }
        const existing=await User.findOne({email})
        if(existing){
            return res.status(400).json({message:"Email already registered try login or use alternate email"})
        }
        const newUser=await User.create({username,password,email,role})
        res.status(201).json({message:"User registered successfully"})
    }catch(error){
        res.status(500).json({message:"Internal server Error"})
    }
}

const loginuser=async (req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
           return res.status(400).json({message:"User not found please enter valid credentials"})
        }
        const ismatch=await user.comparepasswords(password);
        if(!ismatch){
           return res.status(400).json({message:"Invalid credentials"})
        }
        const payload={user_role:user.role}
        const token=jwt.sign(payload,process.env.JWT_SECRET_KEY,{expiresIn:"1h"})
        res.status(200).json({message:"User logged in successfully",token:token})

    }catch(error){
        res.status(500).json({message:"Intgernal server error"})
    }
}
const getuser=async(req,res)=>{
    try{
        const user=await User.find({role:"student"});
        res.status(200).send(user)
    }catch(error){
        res.status(500).json({message:"Internal server error"})
    }
}
export{registeruser,loginuser,getuser}