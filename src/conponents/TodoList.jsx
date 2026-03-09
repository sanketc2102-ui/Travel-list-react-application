import { useState } from "react";

export default function TodoList({ todos, onDeleteItem, onChecked, setTodos }) {
  const [sortyBy, setSortBy] = useState("order");

  function handleSortingOrder(e) {
    setSortBy(e.target.value);

    if (e.target.value === "description") {
      setTodos(
        todos.sort(({ description: d1 }, { description: d2 }) =>
          d1.localeCompare(d2),
        ),
      );
    }

    if (e.target.value === "status") {
      const packedItems = todos.filter((todo) => todo.packed === true);
      const unpackedItems = todos.filter((todo) => todo.packed === false);

      setTodos([...unpackedItems, ...packedItems]);
    }
  }

  return (
    <div className="list">
      <ul>
        {todos?.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.packed}
              onChange={() => onChecked(todo.id)}
            />
            <p style={todo.packed ? { textDecoration: "line-through" } : {}}>
              {todo.quantity} {todo.description}
            </p>
            <button onClick={() => onDeleteItem(todo.id)}>❌</button>
          </li>
        ))}
      </ul>

      <div className="actions">
        <select value={sortyBy} onChange={handleSortingOrder}>
          <option value="order">sort by input order</option>
          <option value="description">sort by description</option>
          <option value="status">sort by packed status</option>
        </select>
        <button onClick={() => setTodos([])}>clear list</button>
      </div>
    </div>
  );
}
