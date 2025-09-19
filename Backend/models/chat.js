import mongoose from "mongoose";

const ChatSchema=new mongoose.Schema({
    user_id:{type:String,required:true,index:true},
    uid:{type:String,required:true,index:true},
    prompts:[
        {
            userPrompt:{type:String,required:true},
            botResponse:{type:String,required:true},
        },
    ],
    feature:{type:String,required:true}
},{timestamps:true});

export const  Chat=mongoose.model('Chat',ChatSchema);