import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
import mongoose from "mongoose";
import ai from "./configs/ai.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection
await connectDB()

app.use(express.json())
app.use(cors())

app.get('/', (req, res)=> res.send("Server is live..."))

app.get('/api/verify-keys', async (req, res) => {
    const checks = {
        mongodb: false,
        jwtSecret: false,
        imagekit: false,
        geminiAI: false
    };
    const errors = [];

    // 1. Check MongoDB
    try {
        if (mongoose.connection.readyState === 1) {
            checks.mongodb = true;
        } else {
            errors.push("Database not connected. Current readyState: " + mongoose.connection.readyState);
        }
    } catch (err) {
        errors.push("MongoDB connectivity check failed: " + err.message);
    }

    // 2. Check JWT Secret
    if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim().length > 10) {
        checks.jwtSecret = true;
    } else {
        errors.push("JWT_SECRET environment variable is missing or too short");
    }

    // 3. Check ImageKit Private Key
    if (process.env.IMAGEKIT_PRIVATE_KEY && process.env.IMAGEKIT_PRIVATE_KEY.trim().startsWith("private_")) {
        checks.imagekit = true;
    } else {
        errors.push("IMAGEKIT_PRIVATE_KEY is missing or invalid");
    }

    // 4. Check Gemini AI Connectivity
    try {
        if (process.env.OPENAI_API_KEY) {
            const response = await ai.chat.completions.create({
                model: process.env.OPENAI_MODEL || "gemini-2.5-flash",
                messages: [{ role: "user", content: "ping" }],
                max_tokens: 5
            });
            if (response && response.choices && response.choices.length > 0) {
                checks.geminiAI = true;
            } else {
                errors.push("Gemini AI API returned an invalid response block");
            }
        } else {
            errors.push("OPENAI_API_KEY environment variable is missing");
        }
    } catch (err) {
        errors.push("Gemini AI connection failed: " + err.message);
    }

    const allSuccessful = Object.values(checks).every(val => val === true);

    if (allSuccessful) {
        return res.status(200).json({
            status: "success",
            message: "all the api key has connected successfully",
            checks
        });
    } else {
        return res.status(500).json({
            status: "error",
            message: "Initialization check failed. Some connections are down or misconfigured.",
            checks,
            errors
        });
    }
});
app.use('/api/users', userRouter)
app.use('/api/resumes', resumeRouter)
app.use('/api/ai', aiRouter)

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
    
});