import { Router } from "express";
import passport from "passport";
import { tokenValidate } from "../middlewares/tokenValidate";
import { authController } from "../controllers/auth";
import { authLimiter } from "../middlewares/rateLimiter";
import { validate } from "../middlewares/validate";
import { login, signup } from "../validators/auth";

const router = Router();

router.post("/login", authLimiter, validate(login), authController.login);
router.post("/signup", authLimiter, validate(signup), authController.signup);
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
