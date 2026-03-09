import { useState } from "react";
import AddTodoForm from "./conponents/AddTodoForm";
import Header from "./conponents/Header";
import Stats from "./conponents/Stats";
import TodoList from "./conponents/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);

  function hanldeAddTodo(todo) {
    setTodos((todos) => [todo, ...todos]);
  }

  function handleDelteItemFromTodoList(id) {
    setTodos((todos) => todos.filter((todo) => todo.id !== id));
  }

  function hanldeCheckTodo(id) {
    setTodos((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, packed: !todo.packed } : todo,
      ),
    );
  }

  return (
    <div className="app">
      <Header />
      <AddTodoForm onAddItem={hanldeAddTodo} />
      <TodoList
        todos={todos}
        onDeleteItem={handleDelteItemFromTodoList}
        onChecked={hanldeCheckTodo}
        setTodos={setTodos}
      />
      <Stats todos={todos} />
    </div>
  );
}
