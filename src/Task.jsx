import { SquareCheckBig } from 'lucide-react';
import { Trash } from 'lucide-react';
import { useState } from 'react';
import { CircleX } from 'lucide-react';
const Task = ({text="NULL", onDelete,id}) => {
    const [isActive,setIsActive]=useState(true)
    function changeMode(){
        setIsActive(!isActive)
    }
  return (
    <div>
      <div className="bg-yellow-300 h-15 w-180 m-auto text-2xl p-3 mb-5  rounded-3xl font-bold text-center flex justify-around h-auto">
        <span className={`${isActive? "bg-green-400":"bg-red-400"} rounded-4xl p-2 active:scale-95 active:bg-green-500 h-10 cursor-pointer`} onClick={changeMode}>{isActive? <SquareCheckBig/> : <CircleX/>}</span>
        <p className='w-90 '>{isActive? text:<del>{text}</del>}  </p>
        <span className='bg-red-400 rounded-4xl p-2 active:scale-95 active:bg-red-500 h-10 cursor-pointer' onClick={()=>{onDelete(id)}}><Trash/></span>
      </div>
    </div>
  )
}

export default Task
