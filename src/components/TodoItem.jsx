import { useState } from "react"

function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {

  const [isEditing, setIsEditing] = useState(false)
  const [newText, setNewText] = useState(todo.text)

  const handleSave = () => {
    if (newText.trim() === "") return
    editTodo(todo.id, newText)
    setIsEditing(false)
  }

  return (
    <div className="todo-item">

      {isEditing ? (
        <>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="todo-input"
          />
          <button className="save-btn" onClick={handleSave}>Save</button>
          <button className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <span
            onClick={() => toggleTodo(todo.id)}
            className={todo.completed ? "completed" : ""}
          >
            {todo.text}
          </span>

          <div>
            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>X</button>
          </div>
        </>
      )}
    </div>
  )
}

export default TodoItem