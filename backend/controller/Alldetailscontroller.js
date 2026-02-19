const mongoose = require("mongoose");
const students = require("../model/Alldatamodel")

const Alldetails = async(req , res)=>
{
    const data = await students.find()
    return res.json({
        success : true , 
        data : data
    })
}

/////////////////////////////////////

const addstudent = async (req, res) => {
    try 
    {
        await students.create(req.body)

        return res.status(201).json({
        success: true,
        message: "Student added successfully"
    })

  } 
  catch (err) 
  {
    if (err.code === 11000) {
      const field = Object.keys(err.keyValue)[0]

      return res.status(400).json({
        success: false,
        error: `${field} already exists`
      })
    }

    return res.status(400).json({
      success: false,
      error: err.message
    })
  }
}
/////////////////////////////


const userdetails = async(req, res)=> 
{
  try 
  {
    const { id } = req.params;

    if (!id) 
    {
      return res.status(400).json({
        success: false,
        error: "ID is required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) 
    {
      return res.status(400).json({
        success: false,
        error: "Invalid student ID"
      });
    }

    const data = await students.findById(id);

    if (!data) 
    {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    return res.status(200).json({
      success: true,
      data
    });

  } 
  catch(error)
  {
    return res.status(500).json({
      success: false,
      error: "Internal Server Error"
    });
  }
};

/////////////////////////////////////////edit


const edit = async(req , res)=>
{
    try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "ID is required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid student ID"
      });
    }

    const updatedStudent = await students.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: updatedStudent
    });

  } catch (error) {

    // 🔥 DUPLICATE KEY ERROR HANDLING
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];

      return res.status(400).json({
        success: false,
        error: `${field} already exists`
      });
    }

    console.error("EDIT ERROR:", error.message);

    return res.status(500).json({
      success: false,
      error: "Internal Server Error"
    });
  }
}

///////////////////////////delete

const deletedata = async(req , res)=>
{
  const {id} = req.params

  // console.log(id);
  

  const deleteddata = await students.findByIdAndDelete(id)

  const data = await students.find()

  return res.json({
    success : true,
    data : data
  })
}


module.exports = {Alldetails , addstudent , userdetails , edit , deletedata}