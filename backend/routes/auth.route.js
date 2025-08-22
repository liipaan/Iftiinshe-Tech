import { Router } from "express";
import { test } from "../controllers/auth.controller.js";
import { register } from "../controllers/auth.controller.js";
const router = Router();

router.get("/test",test)
router.post("/register",register)
export default router;