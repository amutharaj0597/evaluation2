const mongoose=require("mongoose")
const bcrypt=require("bcryptjs")

const userSchema=new mongoose.Schema({
    username:{type:String,required:true,unique:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    role:{type:String,enum:['User', 'Moderator'],default:"user"}
})
userSchema.pre("save",async function(next){
   this.password=await bcrypt.hash(this.password)
   next()
})

module.exports=mongoose.model("User",userSchema)

// username: String, required, unique.
// email: String, required, unique, must be a valid email format.
// password: String, required. Must be hashed using bcryptjs before being saved.
// role: String, with an enum of ['User', 'Moderator'], and a default value of 'User'.