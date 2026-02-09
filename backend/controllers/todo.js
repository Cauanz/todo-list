const getTodos = async (req, res) => {
  try {
  } catch (error) {
    res.send(`There was an error creating the todo, ${error}`);
  }
};

const createTodo = async (req, res) => {
  const { title, content } = req.body;

  try {
    // TODO - CREATING THIS ENDPOINT (THE DATA IS BEING SENT AND CAUGHT CORRECTLY)
    // console.log(title);
    // console.log(content);
  } catch (error) {
    res.send(`There was an error creating the todo, ${error}`);
  }
};

module.exports = {
  getTodos,
  createTodo,
};
