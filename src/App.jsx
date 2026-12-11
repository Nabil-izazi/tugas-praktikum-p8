import { useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

const FILTER_OPTIONS = [
  { id: 'all', label: 'Semua' },
  { id: 'active', label: 'Aktif' },
  { id: 'completed', label: 'Selesai' },
]

const RING_RADIUS = 26
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')

  const handleAddTodo = (text) => {
    const newTodo = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now(),
      text,
      completed: false,
    }

    setTodos((prevTodos) => [...prevTodos, newTodo])
  }

  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  const totalCount = todos.length
  const completedCount = todos.filter((todo) => todo.completed).length
  const activeCount = totalCount - completedCount
  const progressPercent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)
  const strokeDashoffset =
    RING_CIRCUMFERENCE - (progressPercent / 100) * RING_CIRCUMFERENCE

  const filterCounts = {
    all: totalCount,
    active: activeCount,
    completed: completedCount,
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="app-shell">
      <div className="app-layout">
        <aside className="desk-sidebar">
          <header className="desk-header">
            <h1 className="app-title">Task List</h1>
          </header>

          <div className="progress-card" aria-label="Ringkasan tugas">
            <div className="progress-ring" aria-hidden="true">
              <svg viewBox="0 0 64 64" className="progress-ring__svg">
                <circle
                  className="progress-ring__track"
                  cx="32"
                  cy="32"
                  r={RING_RADIUS}
                />
                <circle
                  className="progress-ring__fill"
                  cx="32"
                  cy="32"
                  r={RING_RADIUS}
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <span className="progress-ring__value">{progressPercent}%</span>
            </div>

            <div className="progress-meta">
              <p className="app-summary__count">
                <span className="app-summary__done">{completedCount}</span> selesai
                <span className="app-summary__sep" aria-hidden="true">
                  {' '}
                  ·{' '}
                </span>
                {totalCount} total
              </p>
              {totalCount > 0 && completedCount === totalCount && (
                <span className="app-summary__pill">Semua selesai</span>
              )}
            </div>
          </div>

          <TodoForm onAddTodo={handleAddTodo} />
        </aside>

        <main className="desk-main">
          <div className="filter-bar" role="tablist" aria-label="Filter tugas">
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                  onClick={() => setFilter(option.id)}
                >
                  <span>{option.label}</span>
                  <span className="filter-pill__count">
                    {filterCounts[option.id]}
                  </span>
                </button>
              )
            })}
          </div>

          <TodoList
            todos={filteredTodos}
            totalCount={totalCount}
            filter={filter}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
          />
        </main>
      </div>
    </div>
  )
}

export default App
