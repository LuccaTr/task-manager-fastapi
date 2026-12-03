import { useCallback, useEffect, useState } from "react";
import { api } from "./api";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";

const FILTERS = [
  { label: "Todas", value: "" },
  { label: "Pendentes", value: "false" },
  { label: "Concluídas", value: "true" },
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setError("");
      setTasks(await api.list({ done: filter, q: search }));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  useEffect(() => {
    // small debounce so we don't call the API on every key press
    const id = setTimeout(load, 250);
    return () => clearTimeout(id);
  }, [load]);

  async function run(action) {
    try {
      await action();
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  const pending = tasks.filter((t) => !t.done).length;

  return (
    <main className="max-w-2xl mx-auto px-4 py-10 space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-800">Task Manager</h1>
        <p className="text-slate-500">{pending} tarefa(s) pendente(s)</p>
      </header>

      <TaskForm onCreate={(task) => run(() => api.create(task))} />

      <div className="flex flex-wrap gap-2 items-center">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-3 py-1 rounded-full text-sm ${
              filter === f.value ? "bg-indigo-600 text-white" : "bg-white text-slate-600 hover:bg-slate-200"
            }`}
          >
            {f.label}
          </button>
        ))}
        <input
          className="ml-auto border rounded-lg px-3 py-1 text-sm"
          placeholder="Buscar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <p className="bg-rose-100 text-rose-700 rounded-lg p-3 text-sm">{error}</p>}

      {loading ? (
        <p className="text-slate-500">Carregando...</p>
      ) : tasks.length === 0 ? (
        <p className="text-slate-500 text-center py-8">Nenhuma tarefa por aqui.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={(t) => run(() => api.update(t.id, { done: !t.done }))}
              onDelete={(t) => run(() => api.remove(t.id))}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
