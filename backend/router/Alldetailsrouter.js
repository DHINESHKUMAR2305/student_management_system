
const express = require("express")
const {Alldetails, addstudent, userdetails, edit, deletedata} = require("../controller/Alldetailscontroller")

const router = express.Router()

router.route("/alldetails").get(Alldetails)

router.route("/addstudent").post(addstudent)

router.route("/singleuserdetails/:id").get(userdetails)

router.route("/editpage/:id").put(edit)

router.route("/deletedata/:id").delete(deletedata)

module.exports = router