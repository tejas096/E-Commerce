import jwt from "jsonwebtoken";
import { Response } from "express";
export const signToken = (res: Response, user: object) => {
  const secret = process.env.SECRET;

  if (!secret) {
    throw new Error("JWT secret is missing");
  }
  const token = jwt.sign(user, secret, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });

  return token;
};
