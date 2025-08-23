import { Router } from "express";
import {
  createPost,
  getAllPost,
  getPostById,
  updatePost,
  deletePost,
  getUserPost,
} from "../controllers/post.controller.js";
const router = Router();
router.get("/", getAllPost);
router.get("/:id", getPostById);
router.get("/user/:username", getUserPost);
router.post("/create", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);
export default router;
