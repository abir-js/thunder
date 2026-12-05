import { Router } from "express";
import {
  getMessageController,
  sendMessageController,
} from "./message.controller.js";

const messageRouter = Router();

messageRouter.post("/sendmessage/:chatId", sendMessageController);
messageRouter.get("/getmessages/:chatId", getMessageController);

export { messageRouter };
