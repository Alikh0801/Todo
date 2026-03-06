import { useState } from "react";
import type { TodoItem } from "../types/todo";

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function useTodos() {
    const [todos, setTodos] = useState<TodoItem[]>([]);

    const addTodo = (text: string) => {

        const trimmed = text.trim();

        if (!trimmed) return;

        setTodos((prev) => [
            ...prev,
            { id: generateId(), text: trimmed, completed: false }
        ]);
    };

    const toggleTodo = (id: string) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };
    const deleteTodo = (id: string) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };
    return { todos, addTodo, toggleTodo, deleteTodo };
}