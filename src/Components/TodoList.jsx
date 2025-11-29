import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  const [headings, setHeadings] = useState([
    { title: "Grocery Items", todos: ["Milk", "Bread", "Butter"], newTodo: "" },
    { title: "Office Work", todos: ["Finish Report", "Prepare Presentation", "Schedule Meeting"], newTodo: "" }
  ]);

  const [newHeading, setNewHeading] = useState("");

  const addHeading = () => {
    if (newHeading.trim() !== "") {
      setHeadings([...headings, { title: newHeading, todos: [], newTodo: "" }]);
      setNewHeading("");
    }
  };

  const handleDeleteHeading = (index) => {
    const updatedHeadings = [...headings];
    updatedHeadings.splice(index, 1);
    setHeadings(updatedHeadings);
  };

  const handleListInputChange = (index, value) => {
    const updatedHeadings = [...headings];
    updatedHeadings[index].newTodo = value;
    setHeadings(updatedHeadings);
  };

  const handleAddList = (index) => {
    const updatedHeadings = [...headings];
    if (updatedHeadings[index].newTodo.trim() !== "") {
      updatedHeadings[index].todos.push(updatedHeadings[index].newTodo);
      updatedHeadings[index].newTodo = "";
      setHeadings(updatedHeadings);
    }
  };

  return (
    <>
      <div className="todo-container">
        <h1 className="title">My Todo List</h1>
        <div className="input-container">
          <input
            type="text"
            className="heading-input"
            placeholder="Enter heading"
            value={newHeading}
            onChange={(e) => setNewHeading(e.target.value)}
          />
          <button className="add-list-button" onClick={addHeading}>Add Heading</button>
        </div>
      </div>

      <div className="todo_main">
        {headings.map((heading, index) => (
          <div key={index} className="todo-card">
            <div className="heading_todo">
              <h3>{heading.title}</h3>
              <button
                className="delete-button-heading"
                onClick={() => handleDeleteHeading(index)}
              >
                Delete Heading
              </button>
            </div>

            <div className="todo-items">
              {heading.todos.map((todo, i) => (
                <div key={i} className="todo_inside_list">
                  <span>{todo}</span>
                </div>
              ))}
            </div>

            <div className="list-item">
              <input
                type="text"
                className="list-input"
                placeholder="Add List"
                value={heading.newTodo}
                onChange={(e) => handleListInputChange(index, e.target.value)}
              />
              <button
                className="add-list-button"
                onClick={() => handleAddList(index)}
              >
                Add List
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default TodoList;
