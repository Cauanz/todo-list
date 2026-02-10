const { getTodos, createTodo } = require("../controllers/todo");

const routes = require("express").Router();

routes.get("/", (req, res) => {
  res.send("Hello World!")
})


// * GET /todos - get all todos
routes.get("/todos", getTodos);

// * POST /todos - create a new todo
routes.post("/todos", createTodo);

// * GET /todos/:id - get todo by id

// * PUT /todos/:id - update todo by id

// * DELETE /todos/:id - delete todo by id




module.exports = routes;