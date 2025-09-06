import ChatUserPrompt from "./ChatUserPrompt";
import ChatBotResponse from "./ChatBotResponse";
import { useState } from "react";

const Chats = ({ chats,setMessages}) => {
    const [activeChat,setIsActiveChat]=useState();
    const handleSelectChat = (idx) => {
        setIsActiveChat(idx)
        setMessages([])
        chats[idx].prompts.map((prompt, index) => {
            const userPrompt = <ChatUserPrompt key={index + '-user'} text={prompt.userPrompt} />;
            setMessages((prev) => (
                [...prev, userPrompt]
            ))
            const botResponse = <ChatBotResponse key={index + '-bot'} text={prompt.botResponse} />;
            setMessages((prev) => (
                [...prev, botResponse]
            ))
             return
        })
    }
    return (

        <div className="">
            {
                chats.reverse().map((chat, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSelectChat(idx)}
                        className={`flex w-full items-center space-x-3 rounded-lg cursor-pointer px-3 py-2  text-left text-sm font-normal transition-colors
      ${activeChat==idx
                                ? 'bg-slate-200 text-black'
                                : 'text-black hover:bg-slate-100'
                            }`}
                    >
                        <span className="truncate">{chat.prompts[chat.prompts.length-1].userPrompt}</span>
                    </button>
                ))
            }
        </div>

    )
}


export default Chats;