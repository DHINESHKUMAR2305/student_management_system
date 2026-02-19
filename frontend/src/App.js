import { useEffect, useState } from "react";
import "./App.css"
import Crud from "./Crud";
import Nav from "./Nav";
import axios from "axios"
import Addnewstudent from "./Addnewstudent";
import { Route, Routes  } from "react-router-dom"
import {useNavigate} from "react-router-dom"
import Vieww from "./Vieww";
import Edit from "./Edit";

const App =()=>
{

  const navigator = useNavigate()

  const [data , setdata] = useState([])

  useEffect(()=>
  {
    alldata()

  },[])

  const alldata = async()=>
  {
    const sy = await axios.get("http://localhost:2025/alldetails")

    setdata(sy.data.data)
  }
//////////////////////////////////////////////

  const [student , setstudent] = useState({
        name : "",
        registerNo : "",
        district : "",
        phoneNo : "",
        dept : ""
    })

    const handlechange = (e)=>
    {
        const {name , value} = e.target;

        setstudent({
            ...student,[name] : value
        })
        
    }



    const handlesubmit = async () => 
    {
        try 
        {
          if (
            !student.name ||
            !student.registerNo ||
            !student.district ||
            !student.phoneNo ||
            !student.dept
          ) 
          {
            window.alert("Please fill all details")
            return
          }

          if (student.registerNo.toString().length !== 6) 
          {
            window.alert("Register number must be exactly 6 digits")
            return
          }

          if (student.phoneNo.length !== 10) 
          {
            window.alert("Phone number must be exactly 10 digits")
            return
          }

          const res = await axios.post("http://localhost:2025/addstudent",student)

          if (res.data.success) 
          {
            setstudent({
              name: "",
              registerNo: "",
              district: "",
              phoneNo: "",
              dept: ""
            })

            await alldata()

            window.alert("added successfully")
            navigator("/") 
          }

        } 
        catch (err) 
        {
          const msg =err.response?.data?.error || "Something went wrong"
          window.alert(msg)
        }
    } 

      // -----------------------------------------------------------

     
  

  return(
    <div className="app">
      <Nav />
      
      
      <Routes>

        <Route path="/" element={<Crud 
          data = {data}
          alldata = {alldata}
          />}
        />
        <Route path="/addnew" element={<Addnewstudent 
          student = {student}
          setstudent = {setstudent}
          handlesubmit={handlesubmit}
          handlechange = {handlechange}
        />} />

        {/* <Route path="/view/:id" element={<View />}/> */}

        <Route path="/view/:id" element={<Vieww />}/>

        <Route path="/edit/:id" element={<Edit 
          alldata = {alldata}
        />}/>

      </Routes>
      
      
    </div>
  )
}

export default App;