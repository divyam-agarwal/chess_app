// src/app.ts
import express from "express";
import { type Application } from "express";
import passport from "passport";
import cors from "cors";
import cookieParser from "cookie-parser";

import { AuthRoutes } from "../auth/auth.routes.js";
import { UserRoutes } from "../routes/user.routes.js";
import { GameRoutes } from "../routes/game.routes.js";

export class App {
  private app: Application;

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeAuth();
    this.initializeRoutes();
    this.app.listen(process.env.EXPRESS_PORT || 3000, () => {
      console.log(`Server running on port ${process.env.EXPRESS_PORT || 3000}`);
    });
  }

  private initializeMiddlewares() {
    this.app.use(cors({
      origin: ["http://localhost:5173"],
      methods: ["GET", "POST", "PUT", "DELETE"],
      credentials: true,
    }));
    this.app.use(express.json());
    this.app.use(cookieParser()); // MUST be before routes
  }

  private initializeAuth() {
    // this.app.use(
    //   session({
    //     secret: process.env.SESSION_SECRET!,
    //     resave: false,
    //     saveUninitialized: false,
    //   })
    // );

    this.app.use(passport.initialize());
    //this.app.use(passport.session());
  }

  private initializeRoutes() {
    this.app.use("/auth", new AuthRoutes().router);
    const requireAuth = passport.authenticate("jwt", {
      session: false,
    });
    this.app.use("/users", new UserRoutes().router);
    this.app.use("/games", new GameRoutes().router);

    //this.app.get("/health", (_, res) => res.send("OK"));
  }

  public getServer(): Application {
    return this.app;
  }
}
