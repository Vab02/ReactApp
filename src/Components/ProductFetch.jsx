import React, { useEffect, useState } from 'react'

export const ProductFetch = () => {

    const [product,setProduct] = useState([])

    useEffect(()=>{
        fetch("http://localhost:9000/product")
        .then((response)=>(response.ok ? response.json() : []))
        .then((data)=>{
            setProduct(data)
            console.log(data)
        })
        .catch((error)=>console.log("ERROR->" + error.toString()))
    },[])

  return (
    <div className="container mt-5">

    <div className="card shadow-lg border-0 rounded-4">

        <div className="card-header bg-dark text-white text-center py-3">
            <h2 className="mb-0">🛍 Product List</h2>
        </div>

        <div className="card-body">

            <div className="table-responsive">

                <table className="table table-hover table-striped align-middle text-center">

                    <thead className="table-primary">

                        <tr>
                            <th>PID</th>
                            <th>NAME</th>
                            <th>CID</th>
                            <th>PRICE</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            product.map((p)=>{

                                return(

                                    <tr key={p.PID}>

                                        <td>
                                            <span className="badge bg-dark px-3 py-2">
                                                {p.PID}
                                            </span>
                                        </td>

                                        <td className="fw-bold text-uppercase">
                                            {p.PNAME}
                                        </td>

                                        <td>
                                            <span className="badge bg-info text-dark px-3 py-2">
                                                {p.CID}
                                            </span>
                                        </td>

                                        <td className="text-success fw-bold">
                                            ₹ {p.PRICE}
                                        </td>

                                    </tr>

                                )

                            })
                        }

                    </tbody>

                </table>

            </div>

        </div>

    </div>

</div>
  )
}
