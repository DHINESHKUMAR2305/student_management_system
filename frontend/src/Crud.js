import { Link } from "react-router-dom"
import "./Crud.css"
import axios from "axios"
import { useState } from "react"

const Crud = ({data , alldata})=>
{

    const [search , setsearch] = useState("")


    const filtereddata = data.filter((xx)=>
    (
        xx.name.toLowerCase().includes(search.toLowerCase()) || 
         xx.registerNo.toString().includes(search)
    ))

    const deletedata = async(id)=>
    {
        const confirmDelete = window.confirm("Are you sure you want to delete this student?");
        if (!confirmDelete) return;

        await axios.delete(`http://localhost:2025/deletedata/${id}`)
        await alldata()
    }

    return(
        <div className="crud">

            <div className="one">
                <Link to={"/addnew"}><button>Add new Student</button></Link>
                <input 
                    type="text" 
                    placeholder="Search Student"
                    value={search}
                    onChange={(e)=>setsearch(e.target.value)}
                />
            </div>

            <div className="two">


                <div className="table-container">
                    <table className="table">
                        <thead>
                            <tr className="title">
                                <th>SL.NO</th>
                                <th>NAME</th>
                                <th>REG NO</th>
                                <th>DEPT</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filtereddata.map((xx, index) => (
                                <tr key={xx._id} className="databox">
                                    <td>{index + 1}</td>
                                    <td>{xx.name}</td>
                                    <td>{xx.registerNo}</td>
                                    <td>{xx.dept}</td>
                                    <td className="buttons">
                                        <Link to={`/view/${xx._id}`} ><button className="view">View</button></Link>
                                        <Link to={`/edit/${xx._id}`}><button className="edit">Edit</button></Link>
                                        <button className="delete" onClick={()=>deletedata(xx._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
            </div>

            </div>

        </div>
    )
}

export default Crud