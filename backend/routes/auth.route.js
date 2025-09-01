import { Router } from "express";
import { test } from "../controllers/auth.controller.js";
import {
  register,
  login,
  logout,
  updatedUser,
} from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";
const router = Router();
router.get("/test", test);
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.put("/", protectRoute, updatedUser);

export default router;
