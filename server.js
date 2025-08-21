const express=require("express")
const connecttoDb = require("./configs/db")
const logger = require("./middleware/logger")
const authRouter = require("./routes/authrouter")
const postrouter = require("./routes/postRouts")
const app=express()
app.use(express.json())

app.use(logger)

app.use("/discuss/auth",authRouter)
app.use("/discuss/post",postrouter)
const PORT=process.env.PORT
connecttoDb().then(()=>{
app.listen(PORT,()=>{
    console.log("app is running on port 3000")
})
})
