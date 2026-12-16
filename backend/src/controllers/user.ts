import { Request, Response, NextFunction } from "express";
import { userService } from "../services/user";
import { ApiResponse } from "../utils/ApiResponse";

export const userController = {
  getUser: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      const user = await userService.getUser(userId as string);
      res
        .status(200)
        .json(new ApiResponse("User Details Fetched Successfully.", user));
    } catch (err) {
      next(err);
    }
  },

  getAllUsers: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const users = await userService.getAllUsers();
      res
        .status(200)
        .json(new ApiResponse("Users Details Fetched Successfully.", users));
    } catch (err) {
      next(err);
    }
  },
};
