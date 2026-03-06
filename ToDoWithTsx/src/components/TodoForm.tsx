import type React from "react";


interface TodoFormProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

function TodoForm({ value, onChange, onSubmit }: TodoFormProps) {

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {

        if (e.key === 'Enter') {
            e.preventDefault();
            onSubmit();
        }
    }

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
            className="mb-6 flex gap-2"
        >
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Yeni tapşırıq əlavə edin..."
                aria-label="Yeni tapşırıq mətni"
                className="flex-1 rounded-xl border border-slate-600 bg-slate-700/50 px-4 py-3 text-slate-100 placeholder-slate-500 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
            <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white transition-colors hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-slate-900 active:bg-emerald-700"
            >
                Əlavə et
            </button>
        </form>
    )
}
export default TodoForm;