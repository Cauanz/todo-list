const { getTodos, createTodo } = require("../controllers/todo");

const router = require("express").Router();

router.get("/", (req, res) => {
  res.send("Hello World!")
})


// * GET /todos - get all todos
router.get("/todos", getTodos);

// * POST /todos - create a new todo
router.post("/todos", createTodo);

// * GET /todos/:id - get todo by id

// * PUT /todos/:id - update todo by id

// * DELETE /todos/:id - delete todo by id




module.exports = router;