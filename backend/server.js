import express from "express";
import authRouter from "./routes/auth.route.js";
import dotenv from "dotenv";
import connectMongoDB from "./db/connectDb.js";
import postRouter from "./routes/post.route.js";
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();
app.use(cookieParser())
app.use(express.json());
app.use("/api/auth",authRouter)
app.use("/api/post",postRouter)
const PORT = process.env.PORT || 3000;

app.listen(PORT, connectMongoDB(), () => console.log(`the server is running ${PORT}`));
