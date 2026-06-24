const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,

  priority: {
    type: String,
    default: "Medium"
  },

  dueDate: String,

  category: {
    type: String,
    default: "Study"
  },

  completed: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Task", taskSchema);