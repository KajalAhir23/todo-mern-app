const { PRIORITIES, STATUSES } = require("../constants/taskConstants");

const sendValidationError = (res, errors) => {
  return res.status(400).json({
    success: false,
    message: "Validation failed",
    errors,
  });
};

// POST & PUT check full task body
const validateTaskBody = (req, res, next) => {
  const { title, description, dueDate, priority, status } = req.body || {};
  const errors = [];

  if (typeof title !== "string" || title.trim() === "") {
    errors.push("Title is required");
  }

  if (description !== undefined && typeof description !== "string") {
    errors.push("Description must be a string");
  }

  // dueDate optional, must be valid date if provided
  if (
    dueDate !== undefined &&
    dueDate !== null &&
    dueDate !== "" &&
    isNaN(Date.parse(dueDate))
  ) {
    errors.push("Due date must be a valid date");
  }

  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    errors.push(`Priority must be one of: ${PRIORITIES.join(", ")}`);
  }

  if (status !== undefined && !STATUSES.includes(status)) {
    errors.push(`Status must be one of: ${STATUSES.join(", ")}`);
  }

  if (errors.length > 0) {
    return sendValidationError(res, errors);
  }

  next();
};

const validateStatusBody = (req, res, next) => {
  const { status } = req.body || {};

  if (!STATUSES.includes(status)) {
    return sendValidationError(res, [
      `Status must be one of: ${STATUSES.join(", ")}`,
    ]);
  }

  next();
};

module.exports = { validateTaskBody, validateStatusBody };