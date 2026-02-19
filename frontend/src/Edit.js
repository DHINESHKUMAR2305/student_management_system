
import { useEffect, useState } from "react";
import "./Edit.css";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Edit = ({ alldata }) => 
{

    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setstudent] = useState({
        name: "",
        registerNo: "",
        district: "",
        phoneNo: "",
        dept: ""
    });

    useEffect(() => {
        const fetchUser = async () => {
            try 
            {
                const res = await axios.get(
                    `http://localhost:2025/singleuserdetails/${id}`
                );
                setstudent(res.data.data); 
            } 
            catch (err) 
            {
                console.error(err);
            }
        };

        if (id) {
            fetchUser();
        }
    }, [id]);

    const handlechange = (e) => {
        const { name, value } = e.target;
        setstudent({ ...student, [name]: value });
    };

    const handlesubmit = async () => {
        try {
            if (
                !student.name ||
                !student.district ||
                !student.phoneNo ||
                !student.dept
            ) {
                alert("Please fill all details");
                return;
            }

            if (student.phoneNo.length !== 10) {
                alert("Phone number must be exactly 10 digits");
                return;
            }

            const res = await axios.put(
                `http://localhost:2025/editpage/${id}`,
                student
            );

            if (res.data.success) {
                await alldata();
                alert("Edited successfully");
                navigate("/");
            }

        } catch (err) {
            const msg = err.response?.data?.error || "Something went wrong";
            alert(msg);
        }
    };

    return (
        <div className="edit">
            <div className="inputs">

                <h1>Edit Profile</h1>

                <div className="in">
                    <label>Enter Student Name:</label>
                    <input
                        name="name"
                        value={student.name}
                        onChange={handlechange}
                    />
                </div>

                <div className="in">
                    <label>Enter Student District:</label>
                    <input
                        name="district"
                        value={student.district}
                        onChange={handlechange}
                    />
                </div>

                <div className="in">
                    <label>Enter Student Phone Number:</label>
                    <input
                        name="phoneNo"
                        value={student.phoneNo}
                        onChange={handlechange}
                    />
                </div>

                <div className="in">
                    <label>Enter Student Department:</label>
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

                <button className="add" onClick={handlesubmit}>
                    Edit
                </button>

            </div>
        </div>
    );
};

export default Edit;