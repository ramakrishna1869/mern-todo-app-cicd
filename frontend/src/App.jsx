import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// The updated API URL pointing to the new port
const API_URL = "http://localhost:5001/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodoText, setNewTodoText] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (newTodoText.trim() === "") return;

    try {
      const response = await axios.post(API_URL, { text: newTodoText });
      setTodos([...todos, response.data]);
      setNewTodoText("");
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div className="app-container">
      <div className="todo-container">
        <h1 className="title">MERN To-Do List</h1>
        <form className="input-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            className="todo-input"
            placeholder="Add a new to-do..."
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
          />
          <button type="submit" className="add-button">Add</button>
        </form>
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo._id} className="todo-item">
              <span>{todo.text}</span>
              <button onClick={() => handleDeleteTodo(todo._id)} className="delete-button">
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;