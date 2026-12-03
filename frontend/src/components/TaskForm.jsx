import { useState } from "react";

const empty = { title: "", description: "", priority: "medium", due_date: "" };

export default function TaskForm({ onCreate }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      await onCreate({ ...form, due_date: form.due_date || null });
      setForm(empty);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-4 space-y-3">
      <input
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="O que precisa ser feito?"
        value={form.title}
        onChange={set("title")}
        maxLength={200}
        required
      />
      <textarea
        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Descrição (opcional)"
        rows={2}
        value={form.description}
        onChange={set("description")}
      />
      <div className="flex flex-wrap gap-3 items-center">
        <select className="border rounded-lg px-3 py-2 text-sm" value={form.priority} onChange={set("priority")}>
          <option value="low">Baixa</option>
          <option value="medium">Média</option>
          <option value="high">Alta</option>
        </select>
        <input type="date" className="border rounded-lg px-3 py-2 text-sm" value={form.due_date} onChange={set("due_date")} />
        <button
          disabled={saving}
          className="ml-auto bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-medium px-4 py-2 rounded-lg"
        >
          {saving ? "Salvando..." : "Adicionar"}
        </button>
      </div>
    </form>
  );
}
