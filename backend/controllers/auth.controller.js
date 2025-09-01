import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
export const test = (req, res) => {
  res.json({ message: "api is working properly" });
};
//Register
export const register = async (req, res) => {
  try {
    const { fullname, username, email, password } = req.body;
    //let's check if they all the fields are available
    if (!fullname || !username || !email || !password) {
      return res.status(400).json({ error: "Fill all fields" });
    }
    //let's check if the email is correct format
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }
    //let's check if the user with same email already existing
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res
        .status(400)
        .json({ error: "User have this Email already existing" });
    }
    //let's check if the user with same username already existing
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res
        .status(400)
        .json({ error: "User have username this Email already existing" });
    }
    //let's check the password is at least 6 character long
    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters long" });
    }
    //let's hash the password
    const hashedPassword = bcrypt.hashSync(password, 10);
    //let's create new user
    const newUser = new User({
      fullname,
      username,
      email,
      password: hashedPassword,
    });
    if (newUser) {
      await newUser.save();
      generateTokenAndSetCookie(newUser._id, res);
      return res.status(201).json({
        _id: newUser._id,
        fullname: newUser.fullname,
        username: newUser.username,
        email: newUser.email,
        isAdmin: user.isAdmin,
        isActivated: user.isActivated,
      });
    } else {
      return res.status(400).json({ error: "Invalid user data" });
    }
  } catch (error) {
    console.log(`Error signup controller ${error.message}`);
    return res.status(500).json({ error: "Internal server error" });
  }
};

//Login
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    //check if the fields are empty
    if (!username || !password) {
      return res
        .status(400)
        .json({ error: "username and password are required" });
    }

    //let's check the user existing
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(404)
        .json({ error: `User with the ${username} username doesn't exist` });
    }

    //compare the password
    const isPasswordCorrect = bcrypt.compareSync(password, user?.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    generateTokenAndSetCookie(user._id, res);
    return res.status(200).json({
      _id: user._id,
      fullname: user.fullname,
      username: user.username,
      email: user.email,
      isAdmin: user.isAdmin,
      isActivated: user.isActivated,
    });
  } catch (error) {
    console.error(`Error login controller:${error.message}`);
    return res.status(500).json({ error: "internal server error" });
  }
};

//logout
export const logout = (req, res) => {
  try {
    res.clearCookie("access_token");
    res.status(200).json({ message: "logged out successfully" });
  } catch (error) {
    console.error(`Error in logout controller:${error.message}`);
    return res.status(500).json({ error: "internal server error" });
  }
};
export const updatedUser = async (req, res) => {
  try {
    const { fullname, username, email, password } = req.body;
    const id = req.user._id;
    console.log("Hello");
    const updateFields = {
      fullname,
      username,
      email,
    };

    if (password && password.trim() !== "") {
      updateFields.password = bcrypt.hashSync(password, 10);
    }
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).select("-password");
    if (!updatedUser) {
      return res.status(404).json({ message: "User not Found" });
    }
    res.status(200).json({
      message: "Profile update successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update user error", error.message);
    res.status(500).json({ error: "internal server error" });
  }
};
