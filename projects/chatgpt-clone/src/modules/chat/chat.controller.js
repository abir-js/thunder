import Chat from "../models/chat.model.js";
import Message from "../models/message.model.js";

/**
 * @desc Get recent chats for the authenticated user
 * @access Private
 * @route GET /api/v1/chat/getrecentchats
 */
const getRecentChatsController = async (req, res) => {
  try {
    const userId = req.user.id;
    const chats = await Chat.find({ userId })
      .select("topic createdAt updatedAt")
      .sort({ updatedAt: -1 })
      .limit(20);

    if (!chats || chats.length === 0) {
      return res.status(404).json({ message: "No chats found" });
    }

    res.status(200).json(chats);
  } catch (error) {
    console.error("Error in getRecentChatsController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * @desc Get a chat by its ID
 * @access Private
 * @route GET /api/v1/chat/getchatbyid/:id
 */
const getChatByIdController = async (req, res) => {
  try {
    const chatId = req.params.id;
    const chat = await Chat.findById(chatId);

    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    res.status(200).json(chat);
  } catch (error) {
    console.error("Error in getChatByIdController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * @desc Create a new chat
 * @access Private
 * @route POST /api/v1/chat/createchat
 */
const createChatController = async (req, res) => {
  try {
    // Logic to create a new chat
    const { model } = req.body;

    if (!model) {
      return res.status(400).json({ message: "Model is required" });
    }

    const newChat = await Chat.create({
      userId: req.user.id,
      model,
    });

    res.status(201).json({
      message: "Chat created successfully",
      chatId: newChat._id,
      userId: newChat.userId,
      model: newChat.model,
      usage: newChat.usage,
      topic: newChat.topic,
      createdAt: newChat.createdAt,
    });
  } catch (error) {
    console.error("Error in createChatController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteChatController = async (req, res) => {
  try {
    const chatId = req.params.id;

    if (!chatId) {
      return res.status(404).json({ message: "Chat ID is required" });
    }

    // Verify if chatId belongs to the authenticated user
    const chat = await Chat.findOne({ _id: chatId, userId: req.user.id });
    if (!chat) {
      return res
        .status(404)
        .json({ message: "Chat not found or unauthorized" });
    }

    // Delete associated messages if needed (assuming you have a Message model)
    await Message.deleteMany({ chatId });

    // Delete the chat
    await Chat.deleteOne({ _id: chatId });

    res.status(200).json({ message: "Chat deleted successfully" });
  } catch (error) {
    console.error("Error in deleteChatController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export {
  getRecentChatsController,
  getChatByIdController,
  createChatController,
  deleteChatController,
};
