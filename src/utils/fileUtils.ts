import fs from "fs";
import path from "path";

export function ensureOutputDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function outputFilePath(outputDir: string, filename: string) {
  ensureOutputDir(outputDir);
  return path.join(outputDir, filename);
}
