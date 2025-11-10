const Task = require("../models/task");

const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(http.status.OK).json({ tasks });
  } catch (error) {
    res
      .status(http.status.INTERNAL_SERVER_ERROR)
      .json({ message: error.message });
  }
};

const getTaskById = async (req, res) => {
  const tasksId = req.params.id;
  try {
    const task = await Task.findById(tasksId);
    if (!task) {
      return res
        .status(http.status.NOT_FOUND)
        .json({ message: "Task not found" });
    }
    res.status(http.status.OK).json({ task });
  } catch (error) {
    res
      .status(http.status.INTERNAL_SERVER_ERROR)
      .json({ message: error.message });
  }
};

const createTask = async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(http.status.CREATED).json({ task });
  } catch (error) {
    res
      .status(http.status.INTERNAL_SERVER_ERROR)
      .json({ message: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const tasksId = req.params.id;
    const task = await Task.findByIdAndUpdate(tasksId, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) {
      return res
        .status(http.status.NOT_FOUND)
        .json({ message: "Task not found" });
    }
    res.status(http.status.OK).json({ task });
  } catch (error) {
    res
      .status(http.status.INTERNAL_SERVER_ERROR)
      .json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const tasksId = req.params.id;
    const task = await Task.findByIdAndDelete(tasksId);
    if (!task) {
      return res
        .status(http.status.NOT_FOUND)
        .json({ message: "Task not found" });
    }
    res.status(http.status.OK).json({ message: "Task deleted successfully" });
  } catch (error) {
    res
      .status(http.status.INTERNAL_SERVER_ERROR)
      .json({ message: error.message });
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
