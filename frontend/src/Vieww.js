import "./Vieww.css"
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const Vieww = () => {

    const { id } = useParams();
    const [singleuser, setsingleuser] = useState(null);

    const viewuserdetails = async () => {
        try {
            const sy = await axios.get(
                `http://localhost:2025/singleuserdetails/${id}`
            );
            setsingleuser(sy.data.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (id) {
            viewuserdetails();
        }
    }, [id]);

    return (
        <div className="vieww">

            
            <div className="box">
                {singleuser && (
                    <>
                        <p>Name : <b>{singleuser.name}</b></p>
                        <p>Reg No : <b>{singleuser.registerNo}</b></p>
                        <p>Deptartment : <b>{singleuser.dept}</b></p>
                        <p>District :<b> {singleuser.district}</b></p>
                        <p>Phone No :<b> {singleuser.phoneNo}</b></p>
                    </>
                )}
            </div>
            
        </div>
    );
};

export default Vieww;