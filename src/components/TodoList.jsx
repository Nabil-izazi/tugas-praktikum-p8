import TodoItem from './TodoItem'

const EMPTY_SUBTITLE_BY_FILTER = {
  active: 'Semua tugas kamu sudah selesai.',
  completed: 'Belum ada tugas yang ditandai selesai.',
}

function TodoList({ todos, totalCount, filter, onToggleTodo, onDeleteTodo }) {
  if (todos.length === 0) {
    const subtitle =
      totalCount > 0 && EMPTY_SUBTITLE_BY_FILTER[filter]
        ? EMPTY_SUBTITLE_BY_FILTER[filter]
        : 'Tambahkan tugas pertamamu lewat form di atas.'

    return (
      <div className="todo-empty" role="status">
        <h2 className="todo-empty__title">Belum ada tugas</h2>
        <p className="todo-empty__subtitle">{subtitle}</p>
      </div>
    )
  }

  return (
    <ul className="todo-list" aria-label="Daftar tugas">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={index + 1}
          onToggle={onToggleTodo}
          onDelete={onDeleteTodo}
        />
      ))}
    </ul>
  )
}

export default TodoList
