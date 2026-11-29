import userModel from "../models/user.model.js";

const registerUserController = async (req, res) => {
  try {
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const loginUserController = async (req, res) => {
  try {
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const logoutUserController = async (req, res) => {
  try {
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const getMeController = async (req, res) => {
  try {
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
};
