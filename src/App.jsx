import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("")

  const addTask = () => {
    setTasks([...tasks, newTask])
    setNewTask("")
  }

  return (
  <div className="container"> 
    <div className="form">
      <label htmlFor="task">Tarefa</label>
      <input type="text" name="task" value={newTask} onChange={e => setNewTask(e.target.value)}/>  
      <button onClick={addTask}>Cadastrar</button>
    </div>
    <div className="tasks">
      <span className="pending">Tarefas pendentes</span>
      {tasks.map((task,index) => (
        <div key={index}>
          <span>{task}</span>
        </div>
      ))}
    </div>
  </div>
)
}
export default App
