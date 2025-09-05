import { useState } from "react"
import botLogo from '../assets/logo.png'

const Chat = () => {
    return (
        <div>
            <div className="w-full flex items-center justify-center mb-3">
                <div className="w-[80%] flex justify-end">
                    <div className="max-w-md break-words text-slate-500 bg-slate-100 px-2 py-4 rounded-l-3xl rounded-br-3xl ">
                        What your name dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
                        dddddddddddddddddddddddddddddddddddddddddddd
                    </div>
                </div>
            </div>

            <div className="relative w-full flex items-center justify-center">
                <div className="absolute top-0 left-14">
                    <img src={botLogo} alt="" className="w-6"/>
                </div>
                <div className="w-[80%] flex justify-start">
                    <div className="w-full break-words px-2 py-4  ">
                        What your name dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
                        dddddddddddddddddddddddddddddddddddddddddddd
                        ggggggggggggggggggggggg
                        ggggggggggggggggggg
                        gggggggggggggggggggggggg
                        gggg
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Chat;