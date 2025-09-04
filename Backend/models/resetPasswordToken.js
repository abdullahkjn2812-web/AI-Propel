import mongoose from "mongoose";

const ResetTokenSchema=new mongoose.Schema({
    email:{type:String,reuired:true},
    token:{type:String,required:true},
    createdAt:{type:Date,required:true},
    expireAt:{type:Date,required:true}
})

export const ResetToken=mongoose.model('ResetToken',ResetTokenSchema);