import React, { useState } from 'react'

export const GetStudentById = () => {
    
    const [student,setStudent] = useState([]);
    const [id,setId] = useState();

    const FetchStudent = async() => {
        fetch(`http://localhost:9000/student/${id}`)
        .then((response)=>(response.ok ? response.json() : {}))
        .then((data)=>{
            setStudent(data);
            console.log(data);
        })

        .catch((error)=>console.log("Error in Fetching Data" + error.toString()));

    }

  return (
    <div>
        <h1>GetStudentById</h1>
        <input type='text' value={id} onChange={(e)=>{setId(e.target.value)}}/>
        <button onClick={FetchStudent}>Fetch</button>

        <table className='table table-bordered border-primary table-striped shadow rounded overflow-hidden text-center table-hover'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}
