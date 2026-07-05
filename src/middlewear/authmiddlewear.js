import jwt from "jsonwebtoken"

const authorizefaculty=async(req,res,next)=>{
   try{
     let bearertoken=req.headers.authorization;
    if(!bearertoken || !bearertoken.startsWith("Bearer ")){
        return res.status(401).json({message:"Bearer token is missing"})
    }
    const token =bearertoken.split("Bearer ")[1];
    const decodedversion=jwt.verify(token,process.env.JWT_SECRET_KEY)
    console.log(decodedversion);
    req.user = decodedversion;
    if(decodedversion.user_role!="faculty"){
        return res.status(403).send("you are not authorized tio use this route")
    }else{
        next();
    }
   }catch(error){
   return  res.status(500).json({message:"Internal server error"})
   }
}
export {authorizefaculty}