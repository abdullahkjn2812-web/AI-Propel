import {
    SparklesIcon,
    BookOpenIcon,
    PencilSquareIcon,
    ChatBubbleLeftRightIcon,
    PlusIcon,
    PaperClipIcon,
    ArrowUpIcon,
    DocumentIcon,
    XMarkIcon
} from '@heroicons/react/24/outline';
import { useState, useEffect, useRef } from 'react';
import DashboardUserCard from './DashboardUserCard';
import UserProfile from './UserProfile';
import ChatUserPrompt from './ChatUserPrompt';
import ChatBotResponse from './ChatBotResponse';
import ErrorCard from './ErrorCard';
import Sidebar from './Sidebar';
import pdfToText from "react-pdftotext";
import mammoth from 'mammoth'



// --- Main Conversational UI Component ---
export default function Dashboard({ username, email }) {
    const features = [
        { icon: SparklesIcon, title: 'Idea Originality Check', description: 'Check your idea against global patent databases.', suggestions: ['Is a "smart toaster with a weather app" original?', 'Analyze the novelty of a drone-based delivery system for coffee.', 'Compare my idea for a fitness app with existing patents.'] },
        { icon: BookOpenIcon, title: 'Automated Literature Review', description: 'Analyze research papers to find trends and gaps.', suggestions: ['Summarize recent papers on mRNA vaccine technology.', 'Find gaps in research regarding carbon capture methods.', 'What are the latest trends in quantum computing?'] },
        { icon: PencilSquareIcon, title: 'Intelligent Patent Drafting', description: 'Generate accurate, legally-sound patent claims.', suggestions: ['Draft a patent claim for a new type of solar panel.', 'Help me write the description for a software algorithm.', 'What are the key elements of a strong patent claim?'] },
        { icon: ChatBubbleLeftRightIcon, title: 'Interactive AI Chatbot', description: 'Your guide for refining ideas and patenting.', suggestions: ['What are the first steps to patent an idea?', 'Explain the difference between a utility and a design patent.', 'How can I improve my invention description?'] },
    ];

    const [activeFeature, setActiveFeature] = useState(0);
    const [files, setFiles] = useState([]);
    const fileInputRef = useRef(null);
    const textareaRef = useRef(null);
    const [isShowDashboardUserCard, setIsShowDashboardUserCard] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState([]);
    const [savePrompts, setSavePrompts] = useState({ uid: crypto.randomUUID(), prompts: [] })
    const [chats, setChats] = useState([])
    const [activeChat, setIsActiveChat] = useState();
    const [currentChatIndex, setCurrentChatIndex] = useState();
    const [fileText, setFileText] = useState([]);
    const promptFocus = useRef(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [isChatHistoryFeature, setIsChatHistoryFeature] = useState(false);
    const Icon = features[activeFeature].icon;


    useEffect(() => {
        if (!isChatHistoryFeature) {
            setMessages([])
        }
    }, [activeFeature])


    const handleFileSelect = (event) => {

        if (files.length + event.target.files.length > 2) {
            setErrorMessage('You can upload a maximum of 2 files at a time.');
            setTimeout(() => {
                setErrorMessage('');
            }, 3000);
            return;
        }

        if (event.target.files[0].type !== "application/pdf" && event.target.files[0].type !== "application/msword"
            && event.target.files[0].type !== "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
            return;
        }

        if (event.target.files[0].file === "application/msword" ||
            event.target.files[0].name.endsWith('.doc')) {
            setErrorMessage('DOC files are not supported. Please upload PDF or DOCX files only.');
            setTimeout(() => {
                setErrorMessage('');
            }, 3000);
            return;
        }
        const chosenFiles = Array.from(event.target.files);
        setFiles(prevFiles => [...prevFiles, ...chosenFiles]);
    };


    const removeFile = (indexToRemove) => {
        setFiles(prevFiles => prevFiles.filter((_, index) => index !== indexToRemove));
    };

    // Auto-resize textarea - now depends on the inputValue state
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [inputValue]);


    const handleLogout = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/signout`,
                {
                    method: 'GET',
                }
            )

            const result = await response.json();
            if (result.success) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.reload();
            }
        } catch (error) {

        }
    }

    const handleDashboardUserCard = () => {
        setIsShowDashboardUserCard(!isShowDashboardUserCard);
    }

    useEffect(() => {
        if (promptFocus.current) {
            promptFocus.current.scrollTop = promptFocus.current.scrollHeight;
        }
    });

    useEffect(() => {
        async function getChats() {
            const token = localStorage.getItem('token')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/get-chats`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                }
            )

            const result = await response.json();
            if (result.success) {
                setChats(result.chats)
            } else {
                setChats([])
            }
        }

        getChats();
    }, [messages])


    const cleanString = (str) => {
        const withoutBlankLines = str.replace(/^\s*$(?:\r\n?|\n)/gm, '').trim();
        const withoutExtraSpaces = withoutBlankLines.replace(/\s+/g, ' ');

        return withoutExtraSpaces;
    }

    const extractTextFromDocx = async (arrayBuffer) => {
        const result = await mammoth.extractRawText({ arrayBuffer });
        const text = cleanString(result.value);
        return text || "";
    }


    const addPrompt = (userPrompt, botResponse) => {
        return new Promise((resolve, reject) => {
            setSavePrompts(prevState => {
                try {
                    const newPrompt = { userPrompt, botResponse };

                    const newPromptsState = {
                        ...prevState,
                        prompts: [...prevState.prompts, newPrompt]
                    };

                    resolve(newPromptsState);
                    return newPromptsState;
                } catch (err) {
                    reject(err);
                    return prevState;
                }
            });
        });
    };


    // When user click on the submit/send the prompt button handle here
    const handlePrompt = async (suggestion) => {
        let userPrompt = '';
        let botResponse = '';
        let extractedText = [];
        let isThinking = true;
        const token = localStorage.getItem('token')
        // set which chat is active now form the chats 
        setIsActiveChat((currentChatIndex == null || currentChatIndex == undefined) ? 0 : currentChatIndex)

        // Extract text from Files
        if (files.length > 0) {
            await Promise.all(files.map(async (file) => {
                const name = file.name.toLowerCase();
                const type = file.type;
                const arrayBuffer = await file.arrayBuffer();

                if (type === "application/pdf" || name.endsWith('.pdf')) {
                    try {
                        const text = await pdfToText(file);
                        extractedText.push(text);
                    } catch (error) {
                    }
                } else if (name.endsWith('.docx') || type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
                    const text = await extractTextFromDocx(arrayBuffer);
                    extractedText.push(text);
                }
            }));
            setFileText(extractedText);
        }

        //here checks inputValue empty or not
        if (inputValue.length == 0 && suggestion.length == 0) {
            return;
        } else if (inputValue.length == 0 && suggestion.length > 0) {
            userPrompt = suggestion;
        } else if (inputValue.length > 0 && suggestion.length == 0) {
            userPrompt = inputValue;
        }

        //set user prompt in the chats
        const newUserPrompt = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={true} file={files} />;
        setMessages((prev) => (
            [...prev, newUserPrompt]
        ))
        setInputValue('');
        setFiles([]);

        if (activeFeature == 0) {//Idea Originality Check
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/patent`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ topic: userPrompt, fileText: extractedText })
                })

                //update user prompt thinking in the chats
                const updatedMessages = [...messages];
                updatedMessages[messages.length] = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={false} file={files} />;
                setMessages(updatedMessages);

                //result extract from the response
                const result = await response.json();

                if (!response.ok || result?.error) {
                    botResponse = result?.error || "Failed to analyze patents. Please check your API configuration.";
                } else {
                    botResponse = result?.summary || "No patent summary available.";
                }

                const newBotResponse = <ChatBotResponse key={messages.length + 1} text={botResponse} results={result?.results || []} activeFeature={activeFeature} />;
                setMessages((prev) => (
                    [...prev, newBotResponse]
                ))
            } catch (error) {
                const updatedMessages = [...messages];
                updatedMessages[messages.length] = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={false} />;
                botResponse = "Network error: Failed to reach the server. Please check your connection.";
                const errorResponse = <ChatBotResponse key={messages.length + 1} text={botResponse} activeFeature={activeFeature} />;
                setMessages([...updatedMessages, errorResponse]);
            }

        } else if (activeFeature == 1) {//Automated Literature Review
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/literature`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ topic: userPrompt, fileText: extractedText })
                })

                //update user prompt thinking in the chats
                const updatedMessages = [...messages];
                updatedMessages[messages.length] = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={false} file={files} />;
                setMessages(updatedMessages);

                //result extract from the response
                const result = await response.json();

                if (!response.ok || result?.error || result?.message) {
                    botResponse = result?.error || result?.message || "Failed to generate literature review.";
                } else {
                    botResponse = result?.summary || "No literature summary available.";
                }

                const newBotResponse = <ChatBotResponse key={messages.length + 1} text={botResponse} results={result?.results || []} activeFeature={activeFeature} />;
                setMessages((prev) => (
                    [...prev, newBotResponse]
                ))
            } catch (error) {
                const updatedMessages = [...messages];
                updatedMessages[messages.length] = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={false} />;
                botResponse = "Network error: Failed to reach the server. Please check your connection.";
                const errorResponse = <ChatBotResponse key={messages.length + 1} text={botResponse} activeFeature={activeFeature} />;
                setMessages([...updatedMessages, errorResponse]);
            }

        } else if (activeFeature == 2) {//Intelligent Patent Drafting
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/drafting`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ topic: userPrompt, fileText: extractedText })
                })

                //update user prompt thinking in the chats
                const updatedMessages = [...messages];
                updatedMessages[messages.length] = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={false} file={files} />;
                setMessages(updatedMessages);
                
                //result extract from the response
                const result = await response.json();

                if (!response.ok || result?.error) {
                    botResponse = result?.error || "Failed to generate patent draft. Please check your API quota or key.";
                } else {
                    botResponse = result?.output || "No patent draft generated.";
                }

                const newBotResponse = <ChatBotResponse key={messages.length + 1} text={botResponse} activeFeature={activeFeature} />;
                setMessages((prev) => (
                    [...prev, newBotResponse]
                ))
            } catch (error) {
                const updatedMessages = [...messages];
                updatedMessages[messages.length] = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={false} />;
                botResponse = "Network error: Failed to reach the server. Please check your connection.";
                const errorResponse = <ChatBotResponse key={messages.length + 1} text={botResponse} activeFeature={activeFeature} />;
                setMessages([...updatedMessages, errorResponse]);
            }
        } else if (activeFeature == 3) { // Interactive AI Chatbot
            //get user prompt resposne from the ai
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/gemini`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({ prompt: userPrompt, fileText: extractedText })
                    }
                )
                //update user prompt thinking in the chats
                const updatedMessages = [...messages];
                updatedMessages[messages.length] = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={false} file={files} />;
                setMessages(updatedMessages);

                //result extract from the response
                const result = await response.json();

                if (!response.ok || result?.error) {
                    botResponse = result?.error || "Failed to get AI response. Please check your API quota or key.";
                } else {
                    botResponse = result?.output || "No response received.";
                }

                const newBotResponse = <ChatBotResponse key={messages.length + 1} text={botResponse} activeFeature={activeFeature} />;
                setMessages((prev) => (
                    [...prev, newBotResponse]
                ))

            } catch (error) {
                const updatedMessages = [...messages];
                updatedMessages[messages.length] = <ChatUserPrompt key={messages.length} text={userPrompt} isThinking={false} />;
                botResponse = "Network error: Failed to reach the server. Please check your connection.";
                const errorResponse = <ChatBotResponse key={messages.length + 1} text={botResponse} activeFeature={activeFeature} />;
                setMessages([...updatedMessages, errorResponse]);
            }
        }


        //save chats in database
        if (botResponse) {
            const updatedSavePrompts = await addPrompt(userPrompt, botResponse);
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/save-chats`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({ savePrompts: updatedSavePrompts, feature: activeFeature })
                    }
                )

                if (!response.ok) {
                    return;
                }
            } catch (error) {

            }
        }

    }

    return (
        <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex h-screen font-sans">
            {/* --- Sidebar --- */}
            <Sidebar
                features={features}
                activeFeature={activeFeature}
                setActiveFeature={setActiveFeature}
                chats={chats}
                setMessages={setMessages}
                setSavePrompts={setSavePrompts}
                setIsActiveChat={setIsActiveChat}
                activeChat={activeChat}
                setCurrentChatIndex={setCurrentChatIndex}
                setIsChatHistoryFeature={setIsChatHistoryFeature}
            />

            {/* ErrorCard */}
            {errorMessage &&
                <div className='absolute bottom-0 left-10 z-60'>
                    <ErrorCard message={errorMessage} />
                </div>
            }

            {/* --- Main Content --- */}
            <main className="flex-1 flex flex-col relative">

                <div className='w-full flex justify-between items-center pr-5'>
                    <span
                        className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent
             px-4 py-2 rounded-md text-3xl font-semibold border border-transparent transition-all duration-300 ease-in-out cursor-pointer"
                    >
                        Hello, {username}
                    </span>
                    <UserProfile username={username} email={email}
                        handleDashboardUserCard={handleDashboardUserCard} />
                    {isShowDashboardUserCard &&
                        <div className="absolute top-13 right-7 z-50 transition-all ease-in-out duration-300">
                            <DashboardUserCard username={username} email={email}
                                onLogout={handleLogout} onClose={handleDashboardUserCard} />
                        </div>
                    }
                </div>

                {messages.length > 0 && (
                    <div className='pl-5 '>
                        <span className='bg-slate-100 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700
                        cursor-default px-2  py-1 text-sm rounded-2xl transition-all duration-300 ease-linear'>
                            {features[activeFeature].title}
                        </span>
                    </div>
                )}


                {/* Chat area */}
                {messages.length > 0 && (
                    <div id='chatarea' ref={promptFocus} className='h-[65%] mt-6 overflow-y-scroll'>
                        {

                            messages.map((message) => (
                                message
                            ))
                        }
                    </div>
                )}

                {messages.length == 0 && (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto">

                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-4">

                                <Icon className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-800">{features[activeFeature].title}</h2>
                            <p className="text-slate-500 mt-2">{features[activeFeature].description}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-12 max-w-3xl w-full">
                            {features[activeFeature].suggestions.slice(0, 2).map((suggestion, i) => (
                                <div key={i} onClick={() => handlePrompt(suggestion)} className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer">
                                    {suggestion}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- Chat Input Area --- */}
                <div className="absolute z-50 bottom-2 p-4 w-full">
                    <div className="max-w-3xl mx-auto">
                        {files.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-2">
                                {files.map((file, index) => (
                                    <div key={index} className="relative group bg-slate-100 border border-slate-200 rounded-lg p-1.5 text-xs">
                                        <div className="flex items-center space-x-2">
                                            {file.type.startsWith('image/') ? <img src={URL.createObjectURL(file)} alt={file.name} className="h-8 w-8 object-cover rounded" /> : <DocumentIcon className="h-8 w-8 text-slate-500 flex-shrink-0" />}
                                            <p className="font-medium text-slate-700 truncate flex-1">{file.name}</p>
                                        </div>
                                        <button onClick={() => removeFile(index)} className="z-50 absolute -top-1 -right-1 p-0.5 bg-gray-700 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"><XMarkIcon className="h-3 w-3" /></button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="relative  bg-white dark:bg-slate-800 flex items-center w-full p-2 border border-slate-300 dark:border-slate-600 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500">
                            <button onClick={() => fileInputRef.current.click()} className="p-2 text-slate-500 hover:text-indigo-600">
                                <PaperClipIcon className="h-5 w-5" />
                                <input type="file" multiple ref={fileInputRef} accept=".pdf, .doc, .docx, application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    onChange={handleFileSelect} className="hidden" />
                            </button>
                            <textarea
                                ref={textareaRef}
                                rows="1"
                                placeholder={`Ask ${features[activeFeature].title}...`}
                                // --- FIX #1: Make textarea a controlled component ---
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault(); // prevent adding a new line
                                        if (inputValue.trim() || files.length > 0) {
                                            handlePrompt('');
                                        }
                                    }
                                    // Shift+Enter: do nothing, browser adds new line by default
                                }}
                                className="flex-1  focus:outline-none resize-none max-h-48 text-slate-800 dark:text-slate-100 dark:bg-slate-800 placeholder-slate-400 dark:placeholder-slate-500 px-2"
                            ></textarea>
                            <button
                                onClick={() => handlePrompt('')}
                                disabled={!inputValue.trim() && files.length === 0}
                                className={`p-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed`}
                            >
                                <ArrowUpIcon className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}