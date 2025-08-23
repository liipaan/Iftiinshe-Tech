//protectRouter
import { json } from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
export const protectRoute = async (req, res, next) => {
  try {
    //LET's check if the user has a token or not
    const token = req.cookies.access_token;
    if (!token) {
      return res
        .status(401)
        .json({ error: "Un-authorized or no token provided" });
    }
    //let's verify token get user data
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return res.status(401).json({ error: "Un-authorized:Invalid token" });
    }
    //let's find the user by id
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    //add the user to the request object for further use
    req.user = user;
    //move the next middleware  or controller function
    next();
  } catch (error) {
    console.error(`Error in protect route middleware ${error.message}`);
    res.status(500).json({ Error: "Internal server error" });
  }
};
