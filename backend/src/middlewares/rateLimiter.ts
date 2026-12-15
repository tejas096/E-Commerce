import { rateLimit } from "express-rate-limit";
import { ExpressError } from "../utils/ExpressError";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,

  handler: (req, res, next) => {
    next(new ExpressError(429, "Too many requests. Please try again later."));
  },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  handler: (req, res, next) => {
    next(
      new ExpressError(
        429,
        "Too many attempts. Please try again after 15 minutes.",
      ),
    );
  },
});

export const otpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 3,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(
      new ExpressError(429, "Too many OTP requests. Please try again later."),
    );
  },
});
