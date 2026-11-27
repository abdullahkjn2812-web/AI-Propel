import ChatUserPrompt from "./ChatUserPrompt";
import ChatBotResponse from "./ChatBotResponse";
import { useEffect, useState } from "react";

const Chats = ({ chats, setMessages, activeChat,
    setIsActiveChat, setSavePrompts, setCurrentChatIndex,
     setActiveFeature, setIsChatHistoryFeature }) => {

    const handleSelectChat = (idx) => {
        setIsChatHistoryFeature(true)
        setCurrentChatIndex(idx)
        setIsActiveChat(idx)
        setMessages([])
        setActiveFeature(parseInt(chats[idx].feature))
        chats[idx].prompts.map((prompt, index) => {
            const userPrompt = <ChatUserPrompt key={index + '-user'} text={prompt.userPrompt} file={[]} />;
            setMessages((prev) => (
                [...prev, userPrompt]
            ))
            const botResponse = <ChatBotResponse key={index + '-bot'} text={prompt.botResponse} file={[]} />;
            setMessages((prev) => (
                [...prev, botResponse]
            ))
            return
        })
        setSavePrompts({ uid: chats[idx].uid, prompts: chats[idx].prompts })

    }
    return (

        <div className="">
            {
                chats.map((chat, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSelectChat(idx)}
                        className={`relative flex w-full items-center space-x-3 rounded-lg cursor-pointer px-3 py-2  text-left text-sm font-normal transition-colors
      ${activeChat == idx
                                ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                            }`}
                    >
                        <span className="truncate">{chat.prompts[chat.prompts.length - 1].userPrompt}</span>
                        {activeChat == idx && <span className="absolute right-2 h-2 w-2 bg-gradient-to-r
              from-indigo-500 to-purple-500 rounded-full inline-block animate-pulse"></span>}
                    </button>
                ))
            }
        </div>

    )
}


export default Chats;