import { useState } from "react"
import { FiCopy, FiCheck } from 'react-icons/fi';
import botLogo from '../assets/logo.png'
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

const ChatBotResponse = ({ text, activeFeature, results }) => {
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

                    {activeFeature == 0 &&
                        <a
                            href="/patent-details"
                            onClick={(e) => {
                                e.preventDefault();
                                localStorage.setItem("patentData", JSON.stringify({ results }));
                                window.open("/patent-details", "_blank", "noopener,noreferrer");
                            }}
                            className="absolute -bottom-2 left-8 text-blue-600 dark:text-blue-400 font-medium hover:text-indigo-600 
             hover:underline underline-offset-4 transition-all duration-300 ease-in-out"
                        >
                            Show Details
                        </a>

                    }
                    {activeFeature == 1 &&
                        <a
                            href="/literature-details"
                            onClick={(e) => {
                                e.preventDefault();
                                localStorage.setItem("literatureData", JSON.stringify({ results }));
                                window.open("/literature-details", "_blank", "noopener,noreferrer");
                            }}
                            className="absolute -bottom-2 left-8 text-blue-600 dark:text-blue-400 font-medium hover:text-indigo-600 
             hover:underline underline-offset-4 transition-all duration-300 ease-in-out"
                        >
                            Show Details
                        </a>

                    }


                </div>


            </div>
        </div>
    );
};

export default ChatBotResponse;
