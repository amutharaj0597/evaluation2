const logger=(req,res,next)=>{
    const method=req.method
    const url=req.originalurl
    console.log(`${method} ${url}`)
    next()
}

module.exports=logger