

const express = require("express")
const dotenv = require("dotenv")
const path = require("path")
const cors = require("cors")


dotenv.config({path : path.join(__dirname , "./config/dotenv.env")})

const app = express();
app.use(cors())
app.use(express.json())
const alldetailsrouter = require("./router/Alldetailsrouter");
const connectiondatabase = require("./config/Connectiondatabase");

app.use(alldetailsrouter)
connectiondatabase()


app.listen(process.env.PORT_NO , ()=>
{
    console.log("your port no is "+ process.env.PORT_NO);
})


