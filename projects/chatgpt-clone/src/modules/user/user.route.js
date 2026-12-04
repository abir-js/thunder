import express from "express";
import {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
  publicProfileController,
} from "./user.controller.js";
import authMiddleware from "../../middlewares/auth.middleware.js";

const userRouter = express.Router();

userRouter.post("/register", registerUserController);
userRouter.post("/login", loginUserController);
userRouter.post("/logout", authMiddleware, logoutUserController);
userRouter.get("/me", authMiddleware, getMeController);
userRouter.get("/profile", publicProfileController); // public profile route

export { userRouter };
