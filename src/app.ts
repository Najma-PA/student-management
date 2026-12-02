import express from "express";
import studentRoutes from "./routes/studentRoutes.js";
const app=express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Student management APT is running"
    });
});

app.use("/api/students",studentRoutes);
export default app;