const isAuthenticated = (req, res, next) => {
  // 1. Check karein ki session aur userId exist karte hain ya nahi
  if (!req.session?.userId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Please log in to continue.",
    });
  }

  // 2. Session valid hai -> next middleware ya controller ko control dein
  next();
};
module.exports = { isAuthenticated };