import { Router } from "express";
import {
  createPost,
  getAllPost,
  getPostById,
  updatePost,
  deletePost,
  getUserPost,
} from "../controllers/post.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";
const router = Router();
router.get("/", getAllPost);
router.get("/:id", getPostById);
router.get("/user/:username", getUserPost);
router.post("/create", protectRoute, createPost);
router.put("/:id",protectRoute ,updatePost);
router.delete("/:id",protectRoute, deletePost);
export default router;
