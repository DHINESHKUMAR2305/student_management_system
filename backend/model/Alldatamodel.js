
const mongoose = require("mongoose")

const studentschema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true
    },
    registerNo: {
        type: Number,
        required: true,
        unique: true,
        match: [/^\d{6}$/, "Register number must be exactly 6 digits"]
    },
    district: {
        type: String,
        required: true
    },
    phoneNo: 
    {
        type: String,
        required: true,
        unique: true,                
        trim: true,
        match: [/^[6-9]\d{9}$/, "Invalid phone number"] 
    },
    dept: {
        type: String,
        required: true,
        enum: [
            "CSE",
            "IT",
            "AIDS",
            "AIML",
            "CCE",
            "ECE",
            "EEE",
            "MECH",
            "CIVIL",
            "CSBS"
        ]
    }
},
{
    timestamps: true
});

const studentmodel = mongoose.model("student" ,studentschema )

module.exports = studentmodel