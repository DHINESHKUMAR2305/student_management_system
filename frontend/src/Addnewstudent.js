// import { useState } from "react"
import "./Addnewstudent.css"
// import axios from "axios"

const Addnewstudent = ({handlesubmit , handlechange , student , setstudent})=>
{

    
    return(
        <div className="addnewstudent">
            

            <div className="inputs">

                <h1>New Profile</h1>

                <div className="in">
                    <label htmlFor="">Enter Student Name : </label>
                    <input name="name" value={student.name} onChange={handlechange} />
                    {/* <input type="text" placeholder="Name" name="name" value={student.name} onChange={(e)=>handlechange(e)} /> */}
                </div>

                <div className="in">
                    <label htmlFor="">Enter Register Number : </label>
                    <input name="registerNo" value={student.registerNo} onChange={handlechange} />
                    {/* <input type="text" placeholder="Reg no" name="registerNo" value={student.registerNo} onChange={(e)=>handlechange(e)} /> */}
                </div>

                <div className="in">
                    <label htmlFor="">Enter Student District     : </label>
                    <input name="district" value={student.district} onChange={handlechange} />
                    {/* <input type="text" placeholder="district" name="district" value={student.district} onChange={(e)=>handlechange(e)}/> */}
                </div>

                <div className="in">
                    <label htmlFor="">Enter Student Phone Number : </label>
                    <input name="phoneNo" value={student.phoneNo} onChange={handlechange} />
                    {/* <input type="text" placeholder="PhoneNo" name="phoneNo" value={student.phoneNo} onChange={(e)=>handlechange(e)}/> */}
                </div>

                <div className="in">
                    <label htmlFor="">Enter Student Department : </label>
                    <select
                        name="dept"
                        value={student.dept}
                        onChange={handlechange}
                    >
                        <option value="">Select Dept</option>
                        <option>CSE</option>
                        <option>IT</option>
                        <option>AIDS</option>
                        <option>AIML</option>
                        <option>CCE</option>
                        <option>ECE</option>
                        <option>EEE</option>
                        <option>MECH</option>
                        <option>CIVIL</option>
                        <option>CSBS</option>
                    </select>
                </div>

                <button className="add" onClick={handlesubmit   }>Add</button>

            </div>

            
        </div>
    )
}

export default Addnewstudent