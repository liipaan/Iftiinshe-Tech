import { Router } from "express";
import {
  deleteUser,
  getUsers,
  updateUserRoleAndStatus,
} from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";
const router = Router();
router.get("/", protectRoute, getUsers);
router.delete("/:id", protectRoute, deleteUser);
router.put("/:id", protectRoute, updateUserRoleAndStatus);
export default router;
