

const authMiddleware = (req, res, next) => {
  // Check if the user is authenticated
  const isAuthenticated = true; // Replace with your authentication logic

  if (isAuthenticated) {
    next(); // User is authenticated, proceed to the next middleware or route handler
  } else {
    res.status(401).json({ message: "Unauthorized, please log in." }); // User is not authenticated
  }
}

export default authMiddleware;