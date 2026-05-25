import React, { useEffect, useState } from 'react'

export const GetStudent = () => {
    const [student,setStudent] = useState([])

    useEffect(()=>{
        fetch("http://localhost:9000/student")
        .then((response)=>(response.ok ? response.json() : {}))
        .then((data)=>{
            setStudent(data);
            console.log(data);
        })
        .catch((error)=>console.log("Error in fetching data" + error.toString()))
    })
  return (
    <div>
        <h1>GetStudent</h1>
        <table className='table table-bodered table-hover table-striped shadow rounded overflow-hidden text-center '>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                </tr>
            </thead>
            <tbody>
               {student.map((s)=>{
                return(
                    <tr key={s.id}>
                        <td>{s.id}</td>
                        <td>{s.name}</td>
                    </tr>
                )
               })}
            </tbody>
        </table>
    </div>
  )
}
