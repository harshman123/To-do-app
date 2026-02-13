import React from 'react'
import { useState } from 'react'

const App = () => {
  const [input, setInput] = useState("")
  const [tasks, setTasks] = useState([])

  function handleAddTask() {
    if (input.trim() === "") return
    setTasks([...tasks, {text: input, completed: false}])
    setInput("")
  }
  function handleDeleteTask(indexToDelete) {
    const isConfirmed = window.confirm("Are you sure you want to delete this task?")
    if (!isConfirmed) return
    // if(indexToDelete == 0) return
    
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete)
    setTasks(updatedTasks)
  }
  function handleAllClear() {
    setTasks([])
  }
  function handleToggleTask(indexToToggle) {
    const updatedTasks = tasks.map((task, index) => {
      if (index === indexToToggle) {
        return { ...task, completed: !task.completed }
      }
      return task
    })
    setTasks(updatedTasks)
  }

  return (
    <div className="app-container">
      <h1>To-Do List</h1>
      <input 
        type="text" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='Add task'
      />
      <button onClick={handleAddTask}>Add Task</button>
      <div className="task-list">
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>
              <input type="checkbox" checked={task.completed} onChange={() => handleToggleTask(index)} />
              
              
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? "gray" : "black",
              marginLeft: "8px"
            }}
          >
            {task.text}
          </span>
              
              <button onClick={() => handleDeleteTask(index)}>Delete</button> 
            </li>
           
          ))}
        </ul>
      </div>
      <button onClick={handleAllClear}>Clear all tasks</button>
    </div>
  )
}

export default App