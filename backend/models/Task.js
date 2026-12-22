const mongoose = require("mongoose");
const {
  PRIORITIES,
  STATUSES,
  DEFAULT_PRIORITY,
  DEFAULT_STATUS,
} = require("../constants/taskConstants");

const taskSchema = new mongoose.Schema(
  {
    // title required
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    // description optional
    description: {
      type: String,
      trim: true,
      default: "",
    },
    // due date optional
    dueDate: {
      type: Date,
      default: null,
    },
    // only allowed priority values
    priority: {
      type: String,
      enum: {
        values: PRIORITIES,
        message: "Priority must be one of: " + PRIORITIES.join(", "),
      },
      default: DEFAULT_PRIORITY,
    },
    // only allowed status values
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: "Status must be one of: " + STATUSES.join(", "),
      },
      default: DEFAULT_STATUS,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);