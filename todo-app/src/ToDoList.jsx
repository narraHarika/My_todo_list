

import React, { useState } from 'react'

const ToDoList = () => {
    const [tasks,setTasks]=useState([]);
    const [newTask,setNewTask]=useState("");

    const handleInputChange=(e)=>{
      setNewTask(e.target.value);
    }

    const addTask=()=>{
      setTasks([...tasks,newTask])
      setNewTask("")

    }

    const deleteTask=(deleteIndex)=>{
      const newTodo=tasks.filter((item,index)=>{
        return index!==deleteIndex

      }
      
    )
    setTasks(newTodo)

    }

  return (
    <div className="to-do-list">
        <h1>ToDoList</h1>

        <div>

            <input 
                 type="text"
                 placeholder="enter a task"
                 value={newTask}
                 onChange={handleInputChange}/>
            <button
                className="add-btn"
                onClick={addTask}>add</button>   
        </div>
        {
          tasks.map((item,index)=>(
            <div key={index}>
              <h3>{item}</h3>
              <button onClick={()=>deleteTask(index)}> delete  </button>
               
            
            
            </div>
          )
        )
        }
    </div>
  )
}

export default ToDoList