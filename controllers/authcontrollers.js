const user=require("../models/user")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcryptjs")

exports.register=async (req,res)=>{
    try {
        const user=await user.create(req.body)
        res.json({msg:"user created"})
    } catch (error) {
        res.json({error:error.message})
    }
}

exports.login=async(req,res)=>{
    try {
        const {emai,password}=req.body
        let user=await user.findOne({email})
        if(!user) return res.json({error:"invalid"})
        
        const match=await bcrypt.compare(password,user.password)
    } catch (error) {
        res.json({error:error.message})
    }

}