import type { TodoItem as TodoItemType } from "../types/todo";


interface TodoItemProps {
    todo: TodoItemType;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
    return (
        <li className="group flex items-center gap-3 rounded-xl border border-slate-600/50 bg-slate-700/30 px-4 py-3 transition-colors hover:border-slate-500/50 hover:bg-slate-700/50">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                aria-label={`${todo.text} — tamamlama statusu`}
                className="h-5 w-5 cursor-pointer rounded border-slate-500 bg-slate-600 accent-emerald-500 focus:ring-emerald-500/50"
            />
            <span className={`flex-1 text-slate-200 transition-all ${todo.completed ? "line-through opacity-60" : ""}`}>
                {todo.text}
            </span>
            <button
                type="button"
                onClick={() => onDelete(todo.id)}
                aria-label={`"${todo.text}" sil`}
                className="rounded-lg px-3 py-1.5 text-sm text-slate-400 opacity-0 transition-opacity hover:bg-red-500/20 hover:text-red-400 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500/50"
            >
                Sil
            </button>
        </li>
    );
}

export default TodoItem;