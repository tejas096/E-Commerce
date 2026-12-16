import { User } from "../generated/prisma/client";
import { userRepo } from "../repositories/user";
import { ExpressError } from "../utils/ExpressError";

export const userService = {
  getUser: async (id: string): Promise<Omit<User, "password">> => {
    if (!id) throw new ExpressError(404, "ID not extracted from token");
    const user = await userRepo.getUser(id);
    if (!user) throw new ExpressError(404, "User Not Found");
    return user;
  },

  getAllUsers: async (): Promise<any> => {
    const users = await userRepo.getAllUsers();
    return users;
  },
};
