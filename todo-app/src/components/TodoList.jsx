import TodoItem from './TodoItem'

function TodoList(props) {
  return (
    <div>
      {props.todos.map((todo) => (
        <TodoItem
          key={todo.id}
          title={todo.title}
          description={todo.description}
        />
      ))}
    </div>
  )
}

export default TodoList