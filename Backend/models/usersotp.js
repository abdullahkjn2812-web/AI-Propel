import mongoose from "mongoose";

const UserOTPSchema=new mongoose.Schema({
    email:{type:String,required:true,unique:true},
    otp:{type:String,required:true},
    createdAt:{type:Date,required:true},
    expireAt:{type:Date,required:true},
})

export const UserOtp=mongoose.model('UserOtp',UserOTPSchema);