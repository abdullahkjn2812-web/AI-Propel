import { useState } from "react"
import { FiCopy, FiCheck } from 'react-icons/fi';
import botLogo from '../assets/logo.png'
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

const ChatBotResponse = ({ text, activeFeature, results }) => {
    const [isCopy, setIsCopy] = useState(false);
    const displayText = typeof text === "string" && text.trim().length > 0 ? text : (text ? String(text) : "No response generated.");

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(displayText);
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
                                // Headings
                                h1: ({ children }) => (
                                    <h1 className="text-2xl font-bold text-slate-800 mt-6 mb-3 pb-2 border-b-2 border-indigo-200">
                                        {children}
                                    </h1>
                                ),
                                h2: ({ children }) => (
                                    <h2 className="text-xl font-bold text-slate-800 mt-5 mb-2 pb-1 border-b border-slate-200">
                                        {children}
                                    </h2>
                                ),
                                h3: ({ children }) => (
                                    <h3 className="text-base font-semibold text-indigo-700 mt-4 mb-1">
                                        {children}
                                    </h3>
                                ),
                                h4: ({ children }) => (
                                    <h4 className="text-sm font-semibold text-slate-700 mt-3 mb-1 uppercase tracking-wide">
                                        {children}
                                    </h4>
                                ),
                                // Paragraph
                                p: ({ children }) => (
                                    <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-3">
                                        {children}
                                    </p>
                                ),
                                // Lists
                                ul: ({ children }) => (
                                    <ul className="list-none space-y-1 mb-3 pl-2">
                                        {children}
                                    </ul>
                                ),
                                ol: ({ children }) => (
                                    <ol className="list-decimal list-inside space-y-1 mb-3 pl-2 text-slate-700 dark:text-slate-300 text-sm">
                                        {children}
                                    </ol>
                                ),
                                li: ({ children }) => (
                                    <li className="flex items-start gap-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0"></span>
                                        <span>{children}</span>
                                    </li>
                                ),
                                // Bold & Italic
                                strong: ({ children }) => (
                                    <strong className="font-semibold text-slate-900">{children}</strong>
                                ),
                                em: ({ children }) => (
                                    <em className="italic text-slate-600">{children}</em>
                                ),
                                // Blockquote
                                blockquote: ({ children }) => (
                                    <blockquote className="border-l-4 border-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 pl-4 pr-3 py-2 my-3 rounded-r-lg text-slate-600 dark:text-slate-300 text-sm italic">
                                        {children}
                                    </blockquote>
                                ),
                                // Horizontal Rule
                                hr: () => (
                                    <hr className="my-4 border-slate-200" />
                                ),
                                // Table
                                table: ({ children }) => (
                                    <div className="overflow-x-auto my-4 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                                        <table className="w-full text-sm text-left text-slate-700 dark:text-slate-300">
                                            {children}
                                        </table>
                                    </div>
                                ),
                                thead: ({ children }) => (
                                    <thead className="bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 uppercase text-xs font-semibold">
                                        {children}
                                    </thead>
                                ),
                                tbody: ({ children }) => (
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">{children}</tbody>
                                ),
                                tr: ({ children }) => (
                                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">{children}</tr>
                                ),
                                th: ({ children }) => (
                                    <th className="px-4 py-2 border-b border-indigo-100">{children}</th>
                                ),
                                td: ({ children }) => (
                                    <td className="px-4 py-2">{children}</td>
                                ),
                                // Code blocks
                                code({ inline, className, children, ...props }) {
                                    const match = /language-(\w+)/.exec(className || "");
                                    return !inline && match ? (
                                        <SyntaxHighlighter
                                            style={oneLight}
                                            language={match ? match[1] : "text"}
                                            PreTag="div"
                                            className="rounded-lg text-sm my-3"
                                            {...props}
                                        >
                                            {String(children).replace(/\n$/, "")}
                                        </SyntaxHighlighter>
                                    ) : (
                                        <code className="bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded text-xs font-mono border border-indigo-100">
                                            {children}
                                        </code>
                                    );
                                },
                                // Links
                                a: ({ href, children }) => (
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-indigo-600 hover:text-indigo-800 underline underline-offset-2 transition-colors"
                                    >
                                        {children}
                                    </a>
                                ),
                            }}
                        >
                            {displayText}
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

                    {activeFeature == 0 && results && results.length > 0 &&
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
                    {activeFeature == 1 && results && results.length > 0 &&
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
