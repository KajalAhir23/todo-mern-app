// MongoDB ObjectId: exactly 24 hex characters
const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

const validateId = (req, res, next) => {
  const { id } = req.params;

  // jo id invalid to stop kar do, aur error bhej do
  if (!OBJECT_ID_REGEX.test(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID",
    });
  }
  next();
};

module.exports = validateId;