import React from 'react'
import { useState } from 'react'

export const ProductInsert = () => {

    //State for Product Data
    const [data,setData] = useState({
        pname:"",
        cid:"",
        price:""
    })

    //Handle Input Changes 
    const handleChange = (e)=>{
        setData({
            ...data,
            [e.target.name] : e.target.value
        })   
    }

    //Handle Form Submit
    const handleSubmit = async (e)=>{
        e.preventDefault();
        try{
            const response = await fetch("http://localhost:9000/insertProduct",{
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(data)
            });

            const data1 = await response.text()
            alert(data1);
            console.log(data1);
        }
        catch (error) {
            console.log("ERROR -> " + error);
        }
    }

  return (
    <div>
        <h1>Add Product</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label>PNAME: </label>
                <input 
                name='pname'
                type='text'
                value={data.pname}
                onChange={handleChange}
                />
                <br/>
            </div>
            <div>
                <label>CID: </label>
                <input 
                name='cid'
                type='number'
                value={data.cid}
                onChange={handleChange}
                />
                <br/>
            </div>
            <div>
                <label>PRICE: </label>
                <input 
                name='price'
                type='number'
                value={data.price}
                onChange={handleChange}
                />
                <br/>
            </div>
            <div>
                <button type='submit'>ADD PRODUCT</button>
            </div>
        </form>
    </div>
  )
}
