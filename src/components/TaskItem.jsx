import React from 'react'

const TaskItem = ({taskname,deleteTask,CompletedTask}) => {
    return (
        <>
            <li className='task'>
                <div className="taskname">{taskname}</div>
                <div className="buttons">
                    <button className=' btn btnComp' onClick={()=>{CompletedTask(taskname)}}>Complete</button>
                    <button className='btn btnDel' onClick={()=>{deleteTask(taskname)}}>Delete</button>
                </div>
            </li>
        </>
    )
}

export default TaskItem
