import { Router } from "express";
import rateLimit from "express-rate-limit";
import { subscribe } from "../controllers/newsletter.controller.js";

const newsletterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests, try again later" },
});

const router = Router();
router.post("/", newsletterLimiter, subscribe);

export default router;
