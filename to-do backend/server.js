const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const app = express();
app.use(express.json());
app.use(cors());


//let todos=[];
mongoose.connect('mongodb://localhost:27017/mern-app')
.then(() => {console.log('Connected to MongoDB')})
.catch((err) => {console.log( err)});


const todoSchema = new mongoose.Schema({
  title: String,
  description: String
});

const todoModel = mongoose.model('Todo', todoSchema);


app.post('/todos', async (req, res) => {
  const { title, description } = req.body;
  //const newTodo={
  //  id:todos.length + 1,
  //  title,
  //  description
  //};
  //todos.push(newTodo);
  //console.log(todos);
  try {
    const newTodo = new todoModel({ title, description });
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error creating todo" });
  }
});

app.get('/todos', async (req, res) => {

  try {
    const todos = await todoModel.find();
    res.json(todos);
  } catch (error) {
    console.log(error);
    res.status(500).json({message:"Error fetching todos"});
  }

});
//update
app.put('/todos/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  try {
    const updatedTodo = await todoModel.findByIdAndUpdate(id, { title, description }, { new: true });
    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(updatedTodo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error updating todo" });
  }
});
//delete
app.delete('/todos/:id', async (req, res) => {
  const { id } = req.params;    

  try {
    const deletedTodo = await todoModel.findByIdAndDelete(id);
    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error deleting todo" });
  }
});

const PORT = 8000;
app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});