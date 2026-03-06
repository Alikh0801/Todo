import type { TodoItem as todoitem } from "../types/todo";
import TodoItem from "./TodoItem";


interface TodoListProps {
    todos: todoitem[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

function TodoList({ todos, onToggle, onDelete }: TodoListProps) {

    if (todos.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-slate-600 bg-slate-700/30 py-12 text-center">
                <p className="text-slate-400">Siyahı boşdur. Yeni tapşırıq əlavə edin.</p>
            </div>
        )
    }

    return (
        <ul className="space-y-2">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
}
export default TodoList