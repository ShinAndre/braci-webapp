import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createMessage } from "../controllers/messages.controller.js";

const messagesLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many messages, try again later" },
});

const router = Router();
router.post("/", messagesLimiter, createMessage);

export default router;
