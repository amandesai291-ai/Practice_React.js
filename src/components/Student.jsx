import React, { useState } from 'react'
import { StudentCard } from './StudentCard'

export const Student = () => {
   const [name,setname] = useState("Raj");
   const [age, setAge] = useState(21);
   const [marks,setMarks] = useState("85"); 
  return (
    <div>
        <h2>Student</h2>
        <StudentCard
             name = {name} 
             age = {age} 
             marks = {marks}
             setName={setname}
             setAge={setAge}
             setMarks ={setMarks}/>
    </div>
  )
}
