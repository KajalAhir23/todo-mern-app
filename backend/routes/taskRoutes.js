const express = require("express");
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");
const validateId = require("../middleware/validateId");
const {
  validateTaskBody,
  validateStatusBody,
} = require("../middleware/validateTask");


// Router object to define API routes
const router = express.Router();

// /api/tasks
router.route("/").get(getTasks).post(validateTaskBody, createTask);

// /api/tasks/:id/status : only status update
router.patch("/:id/status", validateId, validateStatusBody, updateTaskStatus);

// /api/tasks/:id
router
  .route("/:id")
  .get(validateId, getTaskById)
  .put(validateId, validateTaskBody, updateTask)
  // .delete(validateId, deleteTask);

module.exports = router;