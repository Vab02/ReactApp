import React, { useEffect, useState } from 'react'

export const Fetch = () => {
    const [users, setUsers] = useState([]);
    useEffect(()=>{
        fetch("http://localhost:8000/users")
        .then((response)=>(response.ok ? response.json() : {}))
        .then((data)=>{
            setUsers(data)
            console.log(data)
        })
        .catch((error)=>console.log(error.toString()))
    },[])
  return (
    <div>
        <h1>Fetching Data</h1>
        <table className="table table-bordered table-hover table-striped shadow rounded overflow-hidden text-center">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>ID</th>
                    <th>ID</th>
                    <th>ID</th>
                    <th>ID</th>
                    <th>ID</th>
                    <th>ID</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user)=>{
                    return(
                    <tr key={user.userid}>
                        <td>{user.userid}</td>
                        <td>{user.password}</td>
                        <td>{user.fname}</td>
                        <td>{user.mname}</td>
                        <td>{user.lname}</td>
                        <td>{user.email}</td>
                        <td>{user.contact}</td>
                    </tr>
                    )
                })} 
            </tbody>
        </table>
    </div>
  )
}
