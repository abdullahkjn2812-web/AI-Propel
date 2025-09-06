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

    const handleFileSelect = (event) => {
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
    }, [inputValue]); // Effect now correctly runs when inputValue changes

    const Icon = features[activeFeature].icon;


    useEffect(()=>{
       setMessages([])
    },[activeFeature])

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

    const handlePrompt = () => {
        if (inputValue.length == 0) {
            return;
        }

        const newUserPrompt = <ChatUserPrompt key={messages.length} text={inputValue} />;
        setMessages((prev) => (
            [...prev, newUserPrompt]
        ))

        setInputValue('');
        const newBotResponse = <ChatBotResponse key={messages.length + 1} text={'Hi, Welcome to AI Propel. How i assist you today?'} />
        setTimeout(() => {
            setMessages((prev) => (
                [...prev, newBotResponse]
            ))
        }, 1000);
    }

    return (
        <div className="bg-white text-slate-800 flex h-screen font-sans">
            {/* --- Sidebar --- */}
            <aside className="w-64 flex-shrink-0 bg-slate-50 border-r border-slate-200 p-4 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                        AI Propel
                    </h1>
                </div>
                <a href="#" className="flex items-center justify-center space-x-2 w-full mb-6 px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 text-slate-700 hover:bg-slate-200 transition-colors">
                    <PlusIcon className="h-5 w-5" />
                    <span>New Validation</span>
                </a>
                <nav className="space-y-1 flex-grow overflow-y-auto">
                    {features.map((feature, index) => (
                        <a
                            key={index}
                            href="#"
                            onClick={(e) => { e.preventDefault(); setActiveFeature(index); }}
                            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium
                ${activeFeature === index ? 'bg-slate-200 text-slate-900' : 'text-slate-600 hover:bg-slate-100'}`
                            }
                        >
                            <feature.icon className="h-5 w-5 flex-shrink-0" />
                            <span className="truncate">{feature.title}</span>
                        </a>
                    ))}
                </nav>
                <div className="text-center text-xs text-slate-400 pt-4">
                    <p>&copy; {new Date().getFullYear()} AI Propel</p>
                </div>
            </aside>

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
                        <div className="absolute top-13 right-7 transition-all ease-in-out duration-300">
                            <DashboardUserCard username={username} email={email}
                                onLogout={handleLogout} onClose={handleDashboardUserCard} />
                        </div>
                    }
                </div>

                {messages.length > 0 && (
                    <div className='pl-5 '>
                        <span className='bg-slate-100 hover:bg-slate-300 
                        cursor-default px-2  py-1 text-sm rounded-2xl transition-all duration-300 ease-linear'>
                            {features[activeFeature].title}
                        </span>
                    </div>
                )}


                {/* Chat area */}
                {messages.length > 0 && (
                    <div id='chatarea' className='h-[70%] mt-10 overflow-y-scroll'>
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
                                <div key={i} className="bg-slate-100 p-4 rounded-lg border border-slate-200 text-left text-sm text-slate-700 hover:bg-slate-200 cursor-pointer">
                                    {suggestion}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* --- Chat Input Area --- */}
                <div className="absolute bottom-2 p-4 w-full">
                    <div className="max-w-3xl mx-auto">
                        {files.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-2">
                                {files.map((file, index) => (
                                    <div key={index} className="relative group bg-slate-100 border border-slate-200 rounded-lg p-1.5 text-xs">
                                        <div className="flex items-center space-x-2">
                                            {file.type.startsWith('image/') ? <img src={URL.createObjectURL(file)} alt={file.name} className="h-8 w-8 object-cover rounded" /> : <DocumentIcon className="h-8 w-8 text-slate-500 flex-shrink-0" />}
                                            <p className="font-medium text-slate-700 truncate flex-1">{file.name}</p>
                                        </div>
                                        <button onClick={() => removeFile(index)} className="absolute -top-1 -right-1 p-0.5 bg-gray-700 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"><XMarkIcon className="h-3 w-3" /></button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="relative flex items-center w-full p-2 border border-slate-300 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500">
                            <button onClick={() => fileInputRef.current.click()} className="p-2 text-slate-500 hover:text-indigo-600">
                                <PaperClipIcon className="h-5 w-5" />
                                <input type="file" multiple ref={fileInputRef} onChange={handleFileSelect} className="hidden" />
                            </button>
                            <textarea
                                ref={textareaRef}
                                rows="1"
                                placeholder={`Ask ${features[activeFeature].title}...`}
                                // --- FIX #1: Make textarea a controlled component ---
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="flex-1 bg-transparent focus:outline-none resize-none max-h-48 text-slate-800 placeholder-slate-400 px-2"
                            ></textarea>
                            <button
                                onClick={handlePrompt}
                                disabled={!inputValue.trim() && files.length === 0}
                                className="p-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed"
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