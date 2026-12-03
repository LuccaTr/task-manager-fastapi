const priorityStyles = {
  low: "bg-emerald-100 text-emerald-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-rose-100 text-rose-700",
};
const priorityLabels = { low: "Baixa", medium: "Média", high: "Alta" };

function isOverdue(task) {
  if (!task.due_date || task.done) return false;
  return task.due_date < new Date().toISOString().slice(0, 10);
}

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="bg-white rounded-xl shadow-sm p-4 flex items-start gap-3">
      <input
        type="checkbox"
        className="mt-1 h-5 w-5 accent-indigo-600"
        checked={task.done}
        onChange={() => onToggle(task)}
        aria-label={`Marcar "${task.title}" como concluída`}
      />
      <div className="flex-1 min-w-0">
        <p className={`font-medium break-words ${task.done ? "line-through text-slate-400" : ""}`}>{task.title}</p>
        {task.description && <p className="text-sm text-slate-500 mt-1 break-words">{task.description}</p>}
        <div className="flex gap-2 mt-2 text-xs">
          <span className={`px-2 py-0.5 rounded-full ${priorityStyles[task.priority]}`}>{priorityLabels[task.priority]}</span>
          {task.due_date && (
            <span className={`px-2 py-0.5 rounded-full ${isOverdue(task) ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-600"}`}>
              {isOverdue(task) ? "Atrasada · " : ""}
              {new Date(task.due_date + "T00:00").toLocaleDateString("pt-BR")}
            </span>
          )}
        </div>
      </div>
      <button onClick={() => onDelete(task)} className="text-slate-400 hover:text-rose-600 text-sm">
        Excluir
      </button>
    </li>
  );
}
