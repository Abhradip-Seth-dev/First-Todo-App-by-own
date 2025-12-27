import React from 'react'
import Task from './Task'
import NoTask from './NoTask'

const TaskSection = ({task , setTask}) => {
    function deleteTask(id){
        setTask(prev=>prev.filter(t=>t.id!==id))
    }
  return (
    <div className=' mt-4'>
      <div className={`w-200 ${task.length==0 ? "h-40": "h-120"} m-auto border-2 rounded-3xl overflow-scroll`}>
        <div className="sticky top-0 z-10 backdrop-blur-md bg-white/30 border-b border-white/20">
          <p className='text-center font-extrabold text-3xl py-4'>
            Your Tasks
          </p>
        </div>
        {task.length==0? <NoTask/>:task.map((t)=>{
            return <Task text={t.text} key={t.id} id={t.id} onDelete={deleteTask}/>
        })}
      </div>
      
    </div>
  )
}

export default TaskSection
