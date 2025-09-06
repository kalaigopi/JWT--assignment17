import express from "express";
import mongoose from "mongoose";  
import dotenv from "dotenv";
import cors from "cors";
import user from "./models/user.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";

dotenv.config();


const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("Mongo error:", err.message));
