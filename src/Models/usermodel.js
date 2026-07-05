import mongoose from "mongoose"
import bcrypt from "bcrypt"
const Userschema=new mongoose.Schema(
    {
        username:{
            type:String,
            required:true,
            trim:true,
            minlength:1,
            maxlength:50
        },
        email:{
            type:String,
            trim:true,
            required:true
        },
        password:{
            type:String,
            required:true,
            minlength:2,
            trim:true,
            maxlength:50
        },
        role:{
            type:String,
            required:true,
            trim:true,
            minlength:3,
            maxLength:50
        }
    },
    {
        timestamps:true
    }
)

Userschema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});
//we need to compare our password
Userschema.methods.comparepasswords=async function (password){
    return await bcrypt.compare(password,this.password)
}

export const User=mongoose.model("user",Userschema)