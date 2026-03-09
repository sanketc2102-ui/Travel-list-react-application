import { useState } from "react";

export default function AddTodoForm({ onAddItem }) {
  const [inputTodo, setInputTodo] = useState("");
  const [numOfItems, setNumOfItems] = useState(1);

  function hanldeSubmit(e) {
    e.preventDefault();

    const newTodo = {
      id: crypto.randomUUID(),
      description: inputTodo,
      packed: false,
      quantity: numOfItems,
    };

    onAddItem(newTodo);

    setInputTodo("");
    setNumOfItems(1);
  }

  return (
    <form className="add-form" onSubmit={hanldeSubmit}>
      <h3>what do you need for your 😎 trip?</h3>
      <select
        value={numOfItems}
        onChange={(e) => setNumOfItems(e.target.value)}
      >
        {Array.from({ length: 20 }, (_, index) => index + 1).map(
          (el, index) => (
            <option value={el} key={index}>
              {el}
            </option>
          ),
        )}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={inputTodo}
        onChange={(e) => setInputTodo(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
