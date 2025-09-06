import { useState } from 'react';
import { FiEdit } from 'react-icons/fi';

const ChatUserPrompt = ({ text }) => {
    const [showEdit, setShowEdit] = useState(false)

    const handleMouseOver = () => {
        setShowEdit(true)
    }

    const handleMouseLeave = () => {
        setShowEdit(false)
    }

    return (
        <div onMouseOver={handleMouseOver} onMouseLeave={handleMouseLeave}>
            <div
                className="w-full flex items-center justify-center mb-3">
                <div className="w-[80%] flex justify-end">
                    {/* {showEdit && (
                        <div className='cursor-pointer p-1'>
                            <FiEdit className='text-sm' />
                        </div>
                    )} */}
                    <div className="max-w-md break-words bg-slate-100 px-4 py-4 rounded-l-3xl rounded-br-3xl ">
                        {text}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChatUserPrompt;