const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

export const getTodos = () => request("/api/todos");
export const addTodo = (title) =>
  request("/api/todos", { method: "POST", body: JSON.stringify({ title }) });
export const setDone = (id, done) =>
  request(`/api/todos/${id}`, { method: "PATCH", body: JSON.stringify({ done }) });
export const removeTodo = (id) => request(`/api/todos/${id}`, { method: "DELETE" });
