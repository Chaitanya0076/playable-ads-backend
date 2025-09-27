import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { prisma } from "../prismaClient";
import { outputFilePath } from "../utils/fileUtils";

export async function uploadAsset(req: Request, res: Response) {
  const projectId = req.params.projectId;
  const file = req.file;
  if (!file) return res.status(400).json({ message: "file required" });

  // simple move from tmp to outputs/assets
  const outputsDir = process.env.OUTPUT_DIR || "./outputs";
  const assetDir = path.join(outputsDir, "assets");
  if (!fs.existsSync(assetDir)) fs.mkdirSync(assetDir, { recursive: true });

  const filename = `${Date.now()}_${file.originalname}`;
  const dest = path.join(assetDir, filename);

  fs.renameSync(file.path, dest);

  const asset = await prisma.asset.create({
    data: {
      projectId,
      path: dest,
      type: file.mimetype
    }
  });

  res.status(201).json(asset);
}
