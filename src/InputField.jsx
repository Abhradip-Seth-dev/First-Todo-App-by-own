
import React, { useState } from 'react'

const InputField = ({task , setTask}) => {
    const [value,setValue]=useState("")
    function addTask(e){
        e.preventDefault();
        console.log(e.target[0].value);
        setValue("")
        if (!value.trim()) return;
        setTask(prev=>[...prev,{id:crypto.randomUUID(),text:value}]) 
        console.log(task);
        
    }
  return (
    <div>
      <form className='text-center mt-9' onSubmit={(e)=>addTask(e)}>
        <input type="text" placeholder='Add Some Tasks' className='p-5 w-90 border-2 outline-0 rounded-3xl mr-3' value={value} onChange={(e)=>setValue(e.target.value)} />
        <button className='bg-red-400 p-4 rounded-3xl text-amber-50 active:scale-95'>Add Task</button>
      </form>
    </div>
  )
}

export default InputField
