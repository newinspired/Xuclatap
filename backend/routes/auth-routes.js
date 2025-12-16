


import express from "express";
import { WAITLIST } from "../data/whitelist.js";

const router = express.Router();

/**
 * POST /api/auth/login
 */
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Vérifie si l'utilisateur est dans la waitlist
  const user = WAITLIST.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Accès refusé"
    });
  }

  // Token simple (suffisant pour l’UI)
  return res.json({
    token: "xuclatap-token",
    user: {
      email: user.email,
      name: user.name
    }
  });
});

/**
 * POST /api/auth/logout
 */
router.post("/logout", (req, res) => {
  return res.json({ message: "Déconnecté" });
});

export default router;
