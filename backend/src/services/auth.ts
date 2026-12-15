import { User } from "../generated/prisma/client";
import { authRepo } from "../repositories/auth";
import { ExpressError } from "../utils/ExpressError";
import { loginType, signupType } from "../validators/auth";
import bcrypt from "bcrypt";

type SafeUser = Omit<User, "password">;

export const authService = {
  loginCheck: async (data: loginType): Promise<SafeUser> => {
    const user = await authRepo.findByEmail(data.email);
    if (!user) throw new ExpressError(404, "User Not Found");
    const compare: boolean = await bcrypt.compare(
      data.password,
      user.password as string,
    );
    if (!compare) throw new ExpressError(500, "Wrong Password");
    const { password, ...safeUser } = user;
    return safeUser;
  },

  createUser: async (data: signupType): Promise<SafeUser> => {
    const findUser = await authRepo.findByEmail(data.email);
    if (findUser) throw new ExpressError(400, "User Already Exist");

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const { confirmPassword, ...userData } = data;

    const user = await authRepo.create({
      ...userData,
      password: hashedPassword,
    });
    const { password, ...safeUser } = user;
    return safeUser;
  },
};
