import { useState } from "react"
import botLogo from '../assets/logo.png'

const ChatBotResponse = ({text}) => {
    return (
        <div>
            <div className="relative w-full flex items-center justify-center">
                <div className="absolute top-0 left-14">
                    <img src={botLogo} alt="" className="w-6"/>
                </div>
                <div className="w-[80%] flex justify-start">
                    <div className="w-full break-words px-2 py-4  ">
                        {text}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChatBotResponse;