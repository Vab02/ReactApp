import React, { useState } from 'react'

export const FetchByID = () => {
    const [users,setUsers] = useState([]);
    const [id,setId] = useState();

    const fetchUser = async()=>{
        fetch(`http://localhost:8000/users/${id}`)
        .then((response)=>(response.ok ? response.json() : {}))
        .then((data)=>{
            setUsers(data);
            console.log(data);
        })
        .catch((error)=> console.log(error.toString()))
    }
  return (
    <div>
        <h1>Fetch By Id</h1>
        <input type='text' value={id} onChange={(e)=>{setId(e.target.value)}}/>
        <button onClick={()=>fetchUser(id)}>FETCH</button>

        <table className="table table-bordered table-hover table-striped shadow rounded overflow-hidden text-center">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>PASSWORD</th>
                    <th>FNAME</th>
                    <th>MNAME</th>
                    <th>LNAME</th>
                    <th>EMAIL</th>
                    <th>CONTACT</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{users.userid}</td>
                    <td>{users.password}</td>
                    <td>{users.fname}</td>
                    <td>{users.mname}</td>
                    <td>{users.lname}</td>
                    <td>{users.email}</td>
                    <td>{users.contact}</td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}
