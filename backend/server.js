import express from "express";
import authRouter from "./routes/auth.route.js";
import dotenv from "dotenv";
import connectMongoDB from "./db/connectDb.js";
import postRouter from "./routes/post.route.js";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.route.js"
import { v2 as cloudinary } from "cloudinary";
import e from "express";
dotenv.config();

//cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
const app = express();
app.use(express.json({limit:"10mb"}))
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/post", postRouter);
app.use("/api/users",userRouter)
const PORT = process.env.PORT || 3000;

app.listen(PORT, connectMongoDB(), () =>
  console.log(`the server is running ${PORT}`)
);
