import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import authRoutes from "./routes/auth";
import projectRoutes from "./routes/projects";
import assetsRoutes from "./routes/assests";
import renderRoutes from "./routes/render";
import jobsRoutes from "./routes/jobs";
import analyticsRoutes from "./routes/analytics";

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use("/auth", authRoutes);
app.use("/projects", projectRoutes);
app.use("/projects", assetsRoutes); // /projects/:projectId/assets
app.use("/projects", renderRoutes); // /projects/:projectId/render
app.use("/jobs", jobsRoutes);
app.use("/analytics", analyticsRoutes);

// basic error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: err?.message || "internal error" });
});

export default app;
