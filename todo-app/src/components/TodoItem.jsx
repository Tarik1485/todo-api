function TodoItem(props) {
  return (
    <div className="todo-item">
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </div>
  )
}

export default TodoItem