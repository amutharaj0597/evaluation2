const mongoose=require("mongoose")

const postSchema=new mongoose.Schema({
    title:{type:String,required:true,minlength:5},
    content:{type:String,required:true,minlength:20},
    author:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    tags:[{type:mongoose.Schema.Types.ObjectId,ref:tag}],
    upvotes:[{type:mongoose.Schema.Types.ObjectId,ref:"User",default:[]}],
    comments:[commentSchema]
})
const commentSchema=new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    text:{type:String,required:true},
    createdAt:{type:Date,default:Date.now}
})

module.exports=mongoose.model("Post",postSchema)
// title: String, required, with a minimum length of 5 characters.
// content: String, required, with a minimum length of 20 characters.
// author: A reference to the User model (ObjectId), required.
// tags: An array of ObjectIds, each referencing the Tag model. This creates a many-to-many relationship.
// upvotes: An array of ObjectIds, each referencing a User. Defaults to an empty array.
// comments: An array of embedded comment documents. Each comment sub-document should contain:
// user: A reference to the User model.
// text: String, required.
// createdAt: Date, with a default value.