import rateLimit from "express-rate-limit";
import { Request, Response } from "express";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    res.status(429).json({
      isSuccess: false,
      Message: "Too many requests, please try again later",
    });
  },
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    res.status(429).json({
      isSuccess: false,
      Message: "Too many login attempts, please try again later",
    });
  },
});
