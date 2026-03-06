import TodoPage from "./components/TodoPage"

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
        <TodoPage />
      </div>
    </div>
  )
}

export default App