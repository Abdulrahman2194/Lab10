import { useEffect, useState } from "react";
import { addTodo, getTodos, removeTodo, setDone } from "./api";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  async function run(action) {
    try {
      await action();
      setTodos(await getTodos());
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    run(async () => {});
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    run(async () => {
      await addTodo(title);
      setTitle("");
    });
  }

  return (
    <main>
      <h1>Todos</h1>
      <form onSubmit={handleSubmit}>
        <input
          aria-label="New todo"
          placeholder="What needs doing?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button>Add</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <label className={todo.done ? "done" : ""}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => run(() => setDone(todo._id, !todo.done))}
              />
              {todo.title}
            </label>
            <button onClick={() => run(() => removeTodo(todo._id))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
