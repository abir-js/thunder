import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  createChatController,
  deleteChatController,
  getChatByIdController,
  getRecentChatsController,
} from "../controllers/chat.controller.js";

const chatRouter = Router();

chatRouter.use(authMiddleware);

/**
 * @route GET /getrecentchats
 * @desc Get recent chats for the authenticated user
 * @access Private
 */
chatRouter.get("/getrecentchats", getRecentChatsController);

/**
 * @route GET /getchatbyid/:id
 * @desc Get a chat by its ID
 * @access Private
 */
chatRouter.get("/getchatbyid/:id", getChatByIdController);

/**
 * @route POST /createchat
 * @desc Create a new chat
 * @access Private
 */
chatRouter.post("/createchat", createChatController);

/**
 * @route DELETE /deletechat/:id
 * @desc Delete a chat by its ID
 * @access Private
 */
chatRouter.delete("/deletechat/:id", deleteChatController);

export {chatRouter};
