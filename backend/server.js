import express from "express";
import authRouter from "./routes/auth.route.js";
import dotenv from "dotenv";
import connectMongoDB from "./db/connectDb.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use("/api/auth",authRouter)
const PORT = process.env.PORT || 3000;

app.listen(PORT, connectMongoDB(), () => console.log(`the server is running ${PORT}`));
