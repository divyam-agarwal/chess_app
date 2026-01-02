import express, { Router } from "express";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { User } from "../models/user.model.js";
import jwt from 'jsonwebtoken';


export class AuthRoutes {
  public router: Router;

  constructor() {
    this.router = Router();
    this.initializeRoutes();  
    
  }

  private static setGoogleStrategy() {
    const callbackURL = `http://localhost:${process.env.EXPRESS_PORT || 3000}/auth/google/callback`;
    console.log("Google OAuth Callback URL:", callbackURL);
    passport.use(
      new GoogleStrategy(
        {
          clientID: process.env.GOOGLE_CLIENT_ID || "",
          clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
          callbackURL: callbackURL,
        },
        async (accessToken, _refreshToken, profile, done) => {
          try {
            if (!profile?.emails?.[0]?.value) {
              return done(new Error("No email found in profile"));
            }
            const user = await User.getUser(profile.emails[0].value);
            console.log("google profile:", profile);
            if (!user) {
              console.log("Creating new user");
              const newUser = User.createUser(
                profile.id,
                profile.emails[0].value,
                profile.displayName
              );
              await newUser;
              console.log("Created new user :", newUser);
              done(null, newUser);
            } else {
              done(null, user);
            }
          } catch (error) {
            console.error("Error during Google OAuth:", error);
            done(error as Error);
          }
        }
      )
    );
  }

  private initializeRoutes() {

    this.router.get("/me", (req, res, next)=>{
      
      const tokenToVerify = req.cookies.token;
      if(!tokenToVerify){
        console.log("No token provided");
        return res.status(401).json({message: "Unauthorized"});
        
      }
      try {
        const user = jwt.verify(tokenToVerify, process.env.JWT_SECRET || "abc");
        req.user = user;
        console.log("Token verified successfully");
        next();
      } catch (error) {
        console.log("Invalid token");
        res.sendStatus(401);
        
      }
    }, (req, res) => {
      res.json({ user: req.user });
    });
    AuthRoutes.setGoogleStrategy();
    this.router.get(
      "/google",
      passport.authenticate("google", { scope: ["email", "profile"] })
    );

    this.router.get(
      "/google/callback",
      passport.authenticate("google", {
        session: false,
        failureRedirect: "/login",
      }),
      (req, res) => {
    // Step 3: Issue JWT

    const user = req.user as any;
    console.log(req.user);
    console.log(req.user?.constructor?.name);

      const payload = {
        id: user.id,
        email: user.email,
        name: user.displayName,
      };
      
      const token = jwt.sign(
        payload,
        process.env.JWT_SECRET || "abc",
        { expiresIn: "1h" }
      )
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite : "lax",
        path: "/",
      })
      res.redirect("http://localhost:5173/game");
    }
  );
  

  }
}
