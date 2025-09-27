import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { createProject } from "../controllers/projectController";

const router = express.Router();

router.post("/", authMiddleware, createProject);

export default router;
