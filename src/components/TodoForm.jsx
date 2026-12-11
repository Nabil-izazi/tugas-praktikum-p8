import { useState } from 'react'

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = text.trim()

    if (!trimmed) {
      setError('Tugas tidak boleh kosong.')
      return
    }

    onAddTodo(trimmed)
    setText('')
    setError('')
  }

  const handleChange = (event) => {
    setText(event.target.value)
    if (error) {
      setError('')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className={`todo-form__box ${error ? 'todo-form__box--error' : ''}`}>
        <div className="todo-form__input-wrap">
          <input
            type="text"
            className="todo-form__input"
            placeholder="Tulis tugas baru..."
            value={text}
            onChange={handleChange}
            aria-label="Nama tugas baru"
            aria-invalid={Boolean(error)}
          />
          <kbd className="todo-form__hint" aria-hidden="true">
            Enter ↵
          </kbd>
        </div>

        <button type="submit" className="todo-form__submit">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 3.25V12.75M3.25 8H12.75"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Tambah
        </button>
      </div>

      {error && (
        <p className="todo-form__error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

export default TodoForm
