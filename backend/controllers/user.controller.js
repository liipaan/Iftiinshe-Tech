import User from "../models/user.model.js";
export const getUsers = async (req, res) => {
  try {
    //check if the user is admin
    if (!req.user || !req.user.isAdmin) {
      res.status(403).json({
        success: false,
        message: "You are not authorized to view users list",
      });
    }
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

export const deleteUser = async (req, res) => {
  try {
    if (!req.user || !req.user.isAdmin) {
      res.status(403).json({
        success: false,
        message: "You are not  authorized to delete this users ",
      });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "user deleted successfully" });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "an error occurred while delete the  users" });
  }
};
