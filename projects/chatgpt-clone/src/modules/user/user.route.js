import express from "express";
import {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
  publicProfileController,
} from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const authRouter = express.Router();

authRouter.post("/register", registerUserController);
authRouter.post("/login", loginUserController);
authRouter.post("/logout", authMiddleware, logoutUserController);
authRouter.get("/me", authMiddleware, getMeController);
authRouter.get("/profile", publicProfileController); // public profile route

export { authRouter };
