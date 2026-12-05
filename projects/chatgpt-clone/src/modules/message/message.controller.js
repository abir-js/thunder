import Message from "./message.model.js";
import Chat from "../chat/chat.model.js";

/**
 * @desc Get messages for a specific chat
 * @access Private
 * @route GET /api/v1/message/getmessages/:chatId
 * @param {string} chatId - The ID of the chat
 * @returns {Object} - The messages for the specified chat
 */
const getMessageController = async (req, res) => {
  try {
    const chatId = req.params.chatId;

    if (!chatId) {
      return res.status(400).json({ message: "Chat ID is required" });
    }

    const chat = await Chat.findOne({ _id: chatId, userId: req.user.id });

    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    const messages = await Message.find({ chatId }).sort({ createdAt: 1 });

    res.status(200).json({
      message: "Messages fetched successfully",
      messages,
    });
    // check if the chatId belongs to the authenticated user
  } catch (error) {
    console.error("Error in getMessageController:", error);
    res.status(500).json({ message: "Error fetching message" });
  }
};

/**
 * @desc Send a message in a specific chat
 * @access Private
 * @route POST /api/v1/message/sendmessage/:chatId
 * @param {string} chatId - The ID of the chat
 * @param {string} content - The content of the message
 * @returns {Object} - The sent message
 */
const sendMessageController = async (req, res) => {
  try {
    const chatId = req.params.chatId;
    const content = req.body.content;

    if (!chatId || !content || content.trim() === "") {
      return res
        .status(400)
        .json({ message: "Chat ID and content are required" });
    }

    // Check if the chat exists and belongs to the authenticated user
    const chat = await Chat.findOne({ _id: chatId, userId: req.user.id });

    if (!chat) {
      return res
        .status(404)
        .json({ message: "Chat not found or unauthorized" });
    }

    const userMessage = await Message.create({
      chatId,
      userId: req.user.id,
      role: "user",
      content,
    });

    // Send the message to the AI model and get the response
    const dummyAIResponse = "This is a dummy AI response."; // Replace with actual AI model integration

    // Save the AI response as a message in the database
    const dummyAIResponseMessage = await Message.create({
      chatId,
      userId: req.user.id, // AI messages don't have a user ID
      role: "assistant",
      content: dummyAIResponse,
    });

    // Return both the user message and AI response
    res.status(201).json({
      message: "Message sent successfully",
      userMessage: userMessage,
      aiMessage: dummyAIResponseMessage,
    });
  } catch (error) {
    console.error("Error in sendMessageController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export { getMessageController, sendMessageController };
