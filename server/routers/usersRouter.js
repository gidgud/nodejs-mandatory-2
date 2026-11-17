import { Router } from "express";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/api/profile", isAuthenticated, (req, res) => {
  res.send({ data: req.session.user });
});

export default router;
