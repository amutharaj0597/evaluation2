const mongoose=requires("mongoose")

const connecttoDb=async()=>{
    try {
        await mongoose.conect(process.env.MONGO_URL)
        console.log("connected to mongodb")
    } catch (error) {
        console.log("connectio error",error)
    }
}

module.exports=connecttoDb