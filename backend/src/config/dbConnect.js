import mongoose from 'mongoose';
import dotenv from "dotenv/config"

const url = process.env.URL

export async function dbConnect() {
    
    try {
        await mongoose.connect(url)
        console.log("MongoDb connected successfully");
    } catch (error) {
        console.log("Connection failed", error);
    }
};