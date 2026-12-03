import { useState } from "react";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const styles = {
    color: "black",
    backgroundColor: "whitesmoke",
    padding: "15px",
    borderRadius: "8px",
    lineHeight: "1.15",
    marginBlockStart: "1em"
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputValue.trim() !== "") {
      setTodos([...todos, inputValue]);
      setInputValue("");
    }
  };

  return (
    <div style={styles}>
      <h1>Todo List</h1>

      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          placeholder="Enter a todo"
          onChange={handleInputChange}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
