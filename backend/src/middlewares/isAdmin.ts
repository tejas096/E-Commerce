import { Request, Response, NextFunction } from "express";
import { ExpressError } from "../utils/ExpressError";

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return next(new ExpressError(401, "Unauthorized"));
  }

  if (req.user.role !== "ADMIN") {
    return next(new ExpressError(403, "Access denied. Admin only."));
  }

  next();
};
