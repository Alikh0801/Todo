import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";


function TodoPage() {
    const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = () => {
        addTodo(inputValue);
        setInputValue('');
    };

    return (
        <section className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6 shadow-xl shadow-black/20 backdrop-blur-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                </div>
                <div>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl">Todo siyahısı</h1>
                    <p className="text-sm text-slate-400">Tapşırıqlarınızı idarə edin</p>
                </div>
            </div>
            <TodoForm
                value={inputValue}
                onChange={setInputValue}
                onSubmit={handleSubmit}
            />
            <TodoList
                todos={todos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
            />
        </section>
    );
}

export default TodoPage;