declare global {
  namespace Express {
    interface User {
      id: string;
      name: string;
      email: string;
      role: "ADMIN" | "USER";
    }
  }
}

export {};
