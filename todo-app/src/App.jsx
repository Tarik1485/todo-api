import TodoList from './components/TodoList'

function App() {

  const todos = [
    {
      id: 1,
      title: 'Вивчити React',
      description: 'Прочитати про компоненти та props',
    },
    {
      id: 2,
      title: 'Створити Todo App',
      description: 'Зробити список через map',
    },
    {
      id: 3,
      title: 'Завантажити на GitHub',
      description: 'Створити публічний репозиторій',
    },
  ]

  return (
    <div className="app">
      <h1>Todo App</h1>

      <TodoList todos={todos} />
    </div>
  )
}

export default App