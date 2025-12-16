


import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth-routes.js";
import recipesRoutes from "./routes/recipes-routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipesRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "Xuclatap API",
    time: new Date().toISOString(),
  });
});

app.listen(3001, () => {
  console.log("Backend Xuclatap lancé sur http://localhost:3001");
});
