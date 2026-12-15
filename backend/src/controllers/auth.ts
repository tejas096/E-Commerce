import { Response, Request, NextFunction } from "express";
import { login, loginType, signup, signupType } from "../validators/auth";
import { authService } from "../services/auth";
import { signToken } from "../utils/signToken";
import { ApiResponse } from "../utils/ApiResponse";

export const authController = {
  login: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userData = login.safeParse(req.body);
      if (!userData.success) throw userData.error;

      const usercreated: loginType = userData.data;

      const user = await authService.loginCheck(usercreated);

      signToken(res, {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
      res
        .status(200)
        .json(new ApiResponse("User Logged in Successfully.", user));
    } catch (err) {
      next(err);
    }
  },

  signup: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userData = signup.safeParse(req.body);
      if (!userData.success) throw userData.error;

      const usercreated: signupType = userData.data;
      const user = await authService.createUser(usercreated);

      signToken(res, {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      });

      res
        .status(200)
        .json(new ApiResponse("User Signed in Successfully.", user));
    } catch (err) {
      next(err);
    }
  },

  logout: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
      });
      res.status(200).json(new ApiResponse("User Logout Successfully."));
    } catch (err) {
      next(err);
    }
  },

  googleHandle: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const user = req.user as any;
      signToken(res, {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
      res.redirect(`${process.env.CLIENT_URL}/outh-success`);
    } catch (err) {
      next(err);
    }
  },
};
