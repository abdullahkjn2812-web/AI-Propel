import mongoose from "mongoose";

const UserOTPSchema=new mongoose.Schema({
    email:{type:String,required:true,unique:true},
    otp:{type:String,required:true},
    createdAt:{type:Date,required:true},
    expireAt:{type:Date,required:true},
    attempts:{type:Number,default:0},
    used:{type:Boolean,default:false},
})
UserOTPSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });
export const UserOtp=mongoose.model('UserOtp',UserOTPSchema);
