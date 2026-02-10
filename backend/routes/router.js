const {
  getTodos,
  createTodo,
  getTodo,
  updateTodo,
  removeTodo,
} = require("../controllers/todo");

const routes = require("express").Router();

// * GET /todos - get all todos
routes.get("/todos", getTodos);

// * POST /todos - create a new todo
routes.post("/todos", createTodo);

// * GET /todos/:id - get todo by id
routes.get("/todos/:id", getTodo);

// * PUT /todos/:id - update todo by id
routes.put("/todos/:id", updateTodo);

// * DELETE /todos/:id - delete todo by id
routes.delete("/todos/:id", removeTodo);

module.exports = routes;
