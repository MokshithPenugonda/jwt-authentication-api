import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./config/db.js";
import userRouter from "./routes/userRoutes.js"



dotenv.config();
const app=express();
app.use(cors({origin:"*"}))
app.use(express.json())
connectDb();

app.use("/api/user",userRouter);


app.listen(3000,()=>{
    console.log("server is running on port 3000")
})