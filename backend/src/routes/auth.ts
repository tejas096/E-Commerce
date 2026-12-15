import { Router } from "express";
import passport from "passport";
import { tokenValidate } from "../middlewares/tokenValidate";
import { authController } from "../controllers/auth";
import { authLimiter } from "../middlewares/rateLimiter";

const router = Router();

router.post("/login", authLimiter, authController.login);
router.post("/signup", authLimiter, authController.signup);
router.delete("/logout", authLimiter, tokenValidate, authController.logout);
router.get(
  "/google",
  authLimiter,
  passport.authenticate("google", { scope: ["profile", "email"] }),
);
router.get(
  "/google/callback",
  authLimiter,
  passport.authenticate("google", {
    session: false,
  }),
  authController.googleHandle,
);

export default router;
