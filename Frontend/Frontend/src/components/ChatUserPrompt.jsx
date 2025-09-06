import { useState } from "react"
import botLogo from '../assets/logo.png'

const ChatUserPrompt = ({text}) => {
    return (
        <div>
            <div className="w-full flex items-center justify-center mb-3">
                <div className="w-[80%] flex justify-end">
                    <div className="max-w-md break-words bg-slate-100 px-4 py-4 rounded-l-3xl rounded-br-3xl ">
                        {text}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChatUserPrompt;