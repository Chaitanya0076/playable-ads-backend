import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { enqueueRender } from "../controllers/renderController";

const router = express.Router();

router.post("/:projectId/render", authMiddleware, enqueueRender);

export default router;
