import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

/**
 * Middleware to authenticate a user
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @param {Function} next - The next middleware function
 * @returns {Object} - The response object
 */
const authMiddleware = async (req, res, next) => {
  // Check if the user is authenticated
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Unauthorized, login required" });
  }

  try {
    const decoded = await jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};
export default authMiddleware;