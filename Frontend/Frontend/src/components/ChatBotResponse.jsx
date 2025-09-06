import { useState, useEffect } from "react"
import { FiCopy, FiCheck } from 'react-icons/fi';
import botLogo from '../assets/logo.png'

const ChatBotResponse = ({ text }) => {
    const [displayedText, setDisplayedText] = useState('')
    const [isCopy, setIsCopy] = useState(false)
    const [isCompleted, setIsCompleted] = useState('not')

    useEffect(() => {
        setDisplayedText('');

        let index = -1;
        const intervalId = setInterval(() => {
            index++;
            setDisplayedText((currentText) => currentText + text[index]);
            if (index == text.length - 1) {
                setIsCompleted('yes');
                clearInterval(intervalId);
            }
        }, 50);

        return () => clearInterval(intervalId);

    }, [text])

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setIsCopy(true);
            setTimeout(() => {
                setIsCopy(false);
            }, 1000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    return (
        <div>
            <div className="relative w-full flex items-center justify-center">
                <div className="absolute top-0 left-14">
                    <img src={botLogo} alt="" className="w-6" />
                </div>
                <div className="relative w-[80%] flex justify-start">
                    <div className="w-full break-words px-2 py-4  ">
                        {displayedText}
                    </div>
                    {isCompleted === 'yes' && (
                        <div onClick={handleCopy} className="absolute -bottom-2 cursor-pointer
                         hover:bg-slate-200 p-1 rounded-2xl">
                            {!isCopy ?
                                <FiCopy  className="text-sm" /> :
                                <FiCheck className="text-sm" />
                            }
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ChatBotResponse;