import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { prisma } from "./db";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      callbackURL: process.env.GOOGLE_CALLBACK_URL || "",
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const existingUser = await prisma.user.findUnique({
          where: {
            email: profile.emails?.[0]?.value,
          },
        });
        if (existingUser) return done(null, existingUser);
        const newUser = await prisma.user.create({
          data: {
            name: profile.displayName,
            email: profile.emails?.[0].value as string,
          },
        });
        done(null, newUser);
      } catch (err) {
        done(err as any);
      }
    },
  ),
);
