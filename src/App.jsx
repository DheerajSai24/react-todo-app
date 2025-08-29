import { useState, useEffect } from 'react'
import './App.css'
import TaskItem from './components/TaskItem'

function App() {
  const [NewTask, setNewTask] = useState("")
  const [mytasks, setmytasks] = useState([])
  const [completedTasks, setcompletedTasks] = useState([])
  const [isLoaded, setIsLoaded] = useState(false) 

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("mytasks"))
    const savedCompleted = JSON.parse(localStorage.getItem("completedTasks"))

    if (savedTasks) setmytasks(savedTasks)
    if (savedCompleted) setcompletedTasks(savedCompleted)

    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("mytasks", JSON.stringify(mytasks))
    }
  }, [mytasks, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("completedTasks", JSON.stringify(completedTasks))
    }
  }, [completedTasks, isLoaded])

  function handleInput(e) {
    setNewTask(e.target.value)
  }

  function addTask() {
    if (NewTask.trim()) {
      setmytasks(prev => [...prev, NewTask.trim()])
      setNewTask("")
    }
  }

  function deleteTask(taskname) {
    setmytasks(prev => prev.filter(x => x !== taskname))
    setcompletedTasks(prev => prev.filter(x => x !== taskname))
  }

  function CompletedTask(taskname) {
    setmytasks(prev => prev.filter(x => x !== taskname))
    setcompletedTasks(prev => [...prev, taskname])
  }

  return (
    <div className="mainBody">
      <div className="TodoListMain">
        <h3>My Todo List</h3>

        <div className='inpArea'>
          <input
            value={NewTask}
            type="text"
            name='todoitem'
            onChange={handleInput}
            placeholder="Enter a task..."
          />
          <button onClick={addTask} className='addbtn'>+</button>
        </div>

        <div className="todos">
          <h5>To be completed</h5>
          <ul>
            {mytasks.map((task, index) => (
              <TaskItem
                taskname={task}
                key={index}
                CompletedTask={CompletedTask}
                deleteTask={deleteTask}
              />
            ))}
          </ul>

          <h5>Completed Tasks</h5>
          <ul>
            {completedTasks.map((task, index) => (
              <TaskItem
                taskname={task}
                key={index}
                deleteTask={deleteTask}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
