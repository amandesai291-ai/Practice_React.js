import React, { useEffect } from 'react'
import { MyCard } from './MyCard'
export const StudentCard = ({name, age ,marks, setAge, setName , setMarks}) => {

     useEffect(() => {
        console.log("Marks Updated:", marks);
    }, [marks]);

    return (
        <div>
            <MyCard>

                <h2>Name : {name}</h2>
                <h3>age : {age}</h3>
                <h3>Marks: {marks}</h3>
                <h5>CLG : SSIT</h5>
                <h5>SEM : 6</h5>
                <h3>
                    Result : {marks >= 35 ? "PASS " : "FAIL"}
                    <h2> {marks >= 35 && "Congratulations..." || ""}</h2>
                </h3>
            </MyCard>

            <button className='btn btn-primary' onClick={() => setName(prevName => prevName === "Raj" ? "Aman" : "Raj")}>Change Name</button>
            <br></br>
            <br></br>
            <button className='btn btn-primary' onClick={() => setMarks(prevMarks => prevMarks <= 100 && prevMarks + 1)}>Increase Marks</button>
            <button className='btn btn-danger' onClick={() => setMarks(prevMarks => prevMarks > 0 ? prevMarks - 1 : prevMarks)}>Decrease Marks</button>
            <br></br>
            <br></br>
            <button className='btn btn-primary' onClick={() => setAge(prevAge => prevAge + 1)}>Increase Age </button>
            <button className='btn btn-danger' onClick={() => setAge(prevAge => prevAge > 18 ? prevAge- 1 : prevAge)}>Decrease Age </button>
           
        </div>
    )
}
