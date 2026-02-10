const todoS = require("../models/todo-model");

const getTodos = async (req, res) => {
  try {
    const todos = await todoS.find({});

    if (!todos) {
      res.send("Something went wrong when retrieving the todos");
    }

    res.send(todos);
  } catch (error) {
    res.send(`There was an error creating the todo, ${error}`);
  }
};

const createTodo = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      res.send("ERROR: missing title or content");
    }

    const findTodo = await todoS.findOne({
      title,
      content,
    });

    if (findTodo) {
      res.send("A task with the same title or content already exists");
    }

    const newTask = new todoS({
      title,
      content,
      created_at: new Date(),
      modified_at: new Date(),
    });
    const result = await newTask.save();

    res.send(result);
  } catch (error) {
    res.send(`There was an error creating the todo, ${error}`);
  }
};

const getTodo = async (req, res) => {
  try {
    const taskId = req.params.id;

    if (!taskId) {
      res.send("No id has been found!");
    }

    const task = await todoS.findById(taskId);

    if (!task) {
      res.send("No task has been found!");
    }

    res.send(task);
  } catch (error) {
    res.send(`There was an error recovering the todo, ${error}`);
  }
};

const updateTodo = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, content } = req.body;

    if (!id || !title || !content) {
      res.send("The task ID or new title or new content is missing!");
    }

    const updatedTask = await todoS.findByIdAndUpdate(id, {
      $set: req.body,
      modified_at: new Date(),
    });

    if (!updatedTask) {
      res.send("Something went wrong when updating the task");
    }

    res.send(updatedTask);
  } catch (error) {
    res.send(`There was an error updating the todo, ${error}`);
  }
};

const removeTodo = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      res.send("The task ID is missing!");
    }

    const removedTask = await todoS.findByIdAndDelete(id);

    if (!removedTask) {
      res.send("Something went wrong when removing the task");
    }

    res.send(removedTask);
  } catch (error) {
    res.send(`There was an error removing the todo, ${error}`);
  }
};

module.exports = {
  getTodos,
  createTodo,
  getTodo,
  updateTodo,
  removeTodo,
};
