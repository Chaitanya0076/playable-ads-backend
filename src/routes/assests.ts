import express from "express";
import multer from "multer";
import { authMiddleware } from "../middlewares/authMiddleware";
import { uploadAsset } from "../controllers/assestController";

const upload = multer({ dest: "tmp/" }); // simple temp storage
const router = express.Router();

router.post("/:projectId/assets", authMiddleware, upload.single("file"), uploadAsset);

export default router;
