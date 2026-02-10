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

// TODO - TERMINAR AS OUTRAS FUNÇÕES
const getTodo = async (req, res) => {
  return;
};

const updateTodo = async (req, res) => {
  return;
};

const removeTodo = async (req, res) => {
  return;
};

module.exports = {
  getTodos,
  createTodo,
  getTodo,
  updateTodo,
  removeTodo,
};
