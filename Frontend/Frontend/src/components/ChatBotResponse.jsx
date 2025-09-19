import { useState } from "react"
import { FiCopy, FiCheck } from 'react-icons/fi';
import botLogo from '../assets/logo.png'
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight} from "react-syntax-highlighter/dist/esm/styles/prism"; 

const ChatBotResponse = ({ text }) => {
    const [isCopy, setIsCopy] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setIsCopy(true);
            setTimeout(() => setIsCopy(false), 1000);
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
                    <div className="w-full break-words px-2 py-4">
                        <ReactMarkdown
                            components={{
                                code({ inline, className, children, ...props }) {
                                    const match = /language-(\w+)/.exec(className || "");
                                    return !inline && match ? (
                                        <SyntaxHighlighter
                                            style={oneLight}
                                            language={match ? match[1] : "text"}
                                            PreTag="div"
                                            className="rounded-lg text-sm"
                                            {...props}
                                        >
                                            {String(children).replace(/\n$/, "")}
                                        </SyntaxHighlighter>
                                    ) : (
                                        <code className="bg-gray-100 px-1 py-0.5 rounded text-sm">
                                            {children}
                                        </code>
                                    );
                                },
                            }}
                        >
                            {text}
                        </ReactMarkdown>
                    </div>
                    <div
                        onClick={handleCopy}
                        className="absolute -bottom-2 cursor-pointer hover:bg-slate-200 p-1 rounded-2xl"
                    >
                        {!isCopy ? (
                            <FiCopy className="text-sm" />
                        ) : (
                            <FiCheck className="text-sm text-green-600" />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatBotResponse;
