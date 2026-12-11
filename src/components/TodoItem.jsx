function TodoItem({ todo, index, onToggle, onDelete }) {
  const formattedIndex = String(index).padStart(2, '0')

  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--completed' : ''}`}>
      <label className="todo-item__label">
        <input
          type="checkbox"
          className="todo-item__native-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-item__checkbox" aria-hidden="true">
          {todo.completed && (
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path
                d="M2.75 7.25L5.5 10L11.25 4.25"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
        <span className="todo-item__index" aria-hidden="true">
          {formattedIndex}
        </span>
        <span className="todo-item__text">{todo.text}</span>
      </label>

      <button
        type="button"
        className="todo-item__delete"
        onClick={() => onDelete(todo.id)}
        aria-label={`Hapus tugas ${todo.text}`}
        title="Hapus tugas"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 7H20M10 11V17M14 11V17M6 7L7 19C7 20.1 7.9 21 9 21H15C16.1 21 17 20.1 17 19L18 7M9 7V4C9 3.45 9.45 3 10 3H14C14.55 3 15 3.45 15 4V7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </li>
  )
}

export default TodoItem
