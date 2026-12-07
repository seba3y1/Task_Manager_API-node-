const Task = require("../models/task");
const asyncWrapper = require("../middleware/async");
const { createCustomError } = require("../errors/customError");

// getAllTasks, createTask and getTask uses asyncWrapper function(refactoring the code)

const getAllTasks = asyncWrapper(async (req, res) => {
  const tasks = await Task.find({});
  res.status(200).json({ tasks });
});

const createTask = asyncWrapper(async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json({ task });
});

const getTask = asyncWrapper(async (req, res, next) => {
  const { id: taskID } = req.params;

  const task = await Task.findById(taskID);
  if (!task) {
    return next(
      createCustomError(`No task with id : ${taskID} was found`, 404),
    );

    // const error = new Error(`No task with id : ${taskID} was found`);
    // error.status = 404;
    // return next(error);

    // return res
    //   .status(404)
    //   .json({ msg: `No task with id : ${taskID} was found` });
  }
  res.status(200).json({ task });
});

//updateTask and deleteTask are not using asyncWrapper Function (not refactored)
// We made this difference for learning perposes

const updateTask = async (req, res, next) => {
  try {
    const { id: taskID } = req.params;
    const task = await Task.findOneAndUpdate({ _id: taskID }, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) {
      return next(
        createCustomError(`No task with id : ${taskID} was found`, 404),
      );
    }
    res.status(200).json({ id: taskID, data: req.body });
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

const deleteTask = async (req, res,next) => {
  const { id: taskID } = req.params;
  try {
    const task = await Task.findOneAndDelete({ _id: taskID });
    if (!task) {
      return next(
        createCustomError(`No task with id : ${taskID} was found`, 404),
      );
    }
    res.status(200).json({ task });
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

module.exports = {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
};
