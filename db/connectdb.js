import mongoose from "mongoose";
import dotenv from "dotenv";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅Mongodb connected successfuly");
  } catch (error) {
    console.log("❌Mongodb connection error", error);
    process.exit(1);
  }
};

export { connectDB };
