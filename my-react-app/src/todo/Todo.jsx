import React, { useState } from "react";


function Todolist() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInpval] = useState("");

  
  const handleInputChange = (e) => {
    setInpval(e.target.value);
  };

 
  const addTodo = (e) => {
    e.preventDefault(); 
    if (inputValue.trim() !== "") {
      setTodos([...todos, inputValue]);
      setInpval(""); 
    }
  };

  // Deletes an item based on its index
  const deleteTodo = (indexToDelete) => {
    setTodos(todos.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>TODO LIST EXAMPLE</h1>
      
      <form onSubmit={addTodo}>
        <input 
          type="text" 
          value={inputValue} 
          onChange={handleInputChange} 
          placeholder="Enter a task..."
        />
        <button type="submit">Add todo</button>
      </form>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo} {" "}
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todolist;