import React, { useState } from "react";
import "./todosapp.css";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  function addTodo() {
    if (!input.trim()) {
      alert("Please write something before adding!");
      return;
    }
    setTodos([...todos, { text: input, done: false }]);
    setInput("");
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  function toggleDone(index) {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  function editTodo(index) {
    setInput(todos[index].text);
    deleteTodo(index);
  }

  return (
    <div className="page">
      <div className="main-box">
        <h2 className="title">To-Do list App📄...✏️</h2>

        <div className="input-area">
          <input
            type="text"
            placeholder="Add your task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addTodo}>Add</button>
        </div>

        <ul className="done-box">
          {todos.map((todo, index) => (
        <li className="todo-row" key={index}>
  <div className="todo-content">
    <span className={todo.done ? "done-text" : ""}>
      {todo.text}
    </span>

    <div className="actions">
      <button onClick={() => toggleDone(index)}>✔</button>
      <button onClick={() => editTodo(index)}>🖊️</button>
      <button onClick={() => deleteTodo(index)}>✖</button>
    </div>
  </div>
</li>

          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
