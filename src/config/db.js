import mongoose from "mongoose"


const connectDb=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongodb connected successfully")
    }catch(error){
        console.log("Error in connecting Mongodb")
    }
}


export default connectDb;