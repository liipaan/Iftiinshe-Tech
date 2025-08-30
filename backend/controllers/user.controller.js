import User from "../models/user.model.js";
export const getUsers = async (req, res) => {
  try {
    //TODO: check if the user is admin
    //fetch users
    const users = await User.find().select("-password");
    if (users.length > 0) {
      return res.status(200).json(users);
    }
    return res.status(404).json([]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "an error occurred while fetching users" });
  }
};
