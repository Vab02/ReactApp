import { useState } from 'react'

export const ProuductFetchId = () => {
    const [product,setProduct] = useState({});
    const [pid,setPid] = useState();

    const fetchbyid = async()=>{
        fetch(`http://localhost:9000/product/${pid}`)
        .then((res)=>(res.ok ? res.json() : {}))
        .then((data)=>{
            setProduct(data);
            console.log(data);
        })
        .catch((error)=>console.log("ERROR->" + error.toString()))
    }
  return (
    <div className="container mt-5">

    <div className="card shadow-lg border-0 rounded-4">

        <div className="card-header bg-dark text-white text-center py-3">
            <h2 className="mb-0">🔍 Product Fetch By ID</h2>
        </div>

        <div className="card-body">

            <div className="row justify-content-center mb-4">

                <div className="col-md-6 d-flex gap-3">

                    <input
                        type="text"
                        className="form-control form-control-lg shadow-sm"
                        placeholder="Enter Product ID"
                        value={pid}
                        onChange={(e)=>setPid(e.target.value)}
                    />

                    <button
                        className="btn btn-success btn-lg px-4 shadow"
                        onClick={fetchbyid}
                    >
                        FETCH
                    </button>

                </div>

            </div>

            <div className="table-responsive">

                <table className="table table-hover table-striped text-center align-middle">

                    <thead className="table-dark">

                        <tr>
                            <th>PID</th>
                            <th>PNAME</th>
                            <th>CID</th>
                            <th>PRICE</th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>

                            <td>
                                <span className="badge bg-dark px-3 py-2">
                                    {product.PID}
                                </span>
                            </td>

                            <td className="fw-bold text-uppercase">
                                {product.PNAME}
                            </td>

                            <td>
                                <span className="badge bg-info text-dark px-3 py-2">
                                    {product.CID}
                                </span>
                            </td>

                            <td className="fw-bold text-success">
                                ₹ {product.PRICE}
                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    </div>

</div>
  )
}
