import mongoose from "mongoose"
import { ENV } from './env.js';
import { log } from "console";

export const connectDB = async () => {
    try{
        const conn = await mongoose.connect(ENV.DB_URL);
        console.log(`✅ connected to MongoDb ${conn.connection.host}`);
        
    } catch (error) {
        console.error("💥 MongoDb connection Error");
        process.exit(1)
    }
}