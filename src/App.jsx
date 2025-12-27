import Header from "./Header";
import InputField from "./InputField";
import TaskSection from "./TaskSection";
import { useState } from "react";


function App() {
  const [task,setTask]=useState([])


  return (
    <>
      <Header/>
      <InputField task={task} setTask={setTask}/>
      <TaskSection task={task} setTask={setTask}/>
    </>
  )
}

export default App
