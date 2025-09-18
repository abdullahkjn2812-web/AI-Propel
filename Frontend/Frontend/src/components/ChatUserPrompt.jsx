import { useState } from 'react';
import { DocumentIcon } from '@heroicons/react/24/outline';
import botLogo from '../assets/logo.png'

const ChatUserPrompt = ({ text, isThinking, file }) => {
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
                className="w-full flex items-center justify-center mb-3 relative">
                <div className="w-[80%] flex flex-col gap-1 items-end">
                    {/* Files */}
                    <div className='flex gap-1'>
                        {file.map(fileItem => (
                            < div className="max-w-sm flex gap-1 bg-slate-100 px-4 py-4 rounded-xl  ">
                                <DocumentIcon className="h-8 w-8 text-slate-500 flex-shrink-0" />
                                <p className="font-medium text-slate-700 truncate flex-1">{fileItem.name}</p>
                            </div>
                        ))}
                    </div>
                    {/* {showEdit && (
                        <div className='cursor-pointer p-1'>
                            <FiEdit className='text-sm' />
                        </div>
                    )} */}
                    <div className="max-w-md break-words bg-slate-100 px-4 py-4 rounded-l-3xl rounded-br-3xl ">
                        {text}
                    </div>
                </div>
                {/*thinking...*/}
                <>
                    {isThinking && (
                        <>
                            <p className='absolute left-26 -bottom-6 animate-pulse'>Thinking...</p>
                            <img src={botLogo} alt="" className="w-6 absolute -bottom-9 left-14" />
                        </>
                    )}
                </>


            </div>
        </div >
    )
}

export default ChatUserPrompt;