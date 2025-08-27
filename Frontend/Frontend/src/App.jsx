// Project: ai-propel-frontend
// Tech: React + Vite + TailwindCSS + Fetch API + Framer Motion
// Modern UI with gradient theme, sidebar for chat history, dark/light toggle, pro-style layout, animations

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";
const API_KEY = import.meta.env.VITE_API_KEY || "change-me";

function App() {
  const [idea, setIdea] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatResponse, setChatResponse] = useState("");
  const [validation, setValidation] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [activeTab, setActiveTab] = useState("chat");
  const [darkMode, setDarkMode] = useState(false);
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  const headers = {
    "x-api-key": API_KEY,
    "Content-Type": "application/json",
  };

  async function runChat() {
    const userMsg = chatInput.trim();
    if (!userMsg) return;

    const newChat = {
      id: Date.now(),
      messages: [{ role: "user", text: userMsg }],
    };
    setChats((prev) => [...prev, newChat]);
    setActiveChat(newChat.id);
    setChatInput("");

    try {
      const res = await fetch(`${API_BASE}/gpt/run`, {
        method: "POST",
        headers,
        body: JSON.stringify({ task: "chat", text: userMsg }),
      });
      const data = await res.json();
      const aiMsg = data.result || "No response";

      setChats((prev) =>
        prev.map((c) =>
          c.id === newChat.id
            ? { ...c, messages: [...c.messages, { role: "ai", text: aiMsg }] }
            : c
        )
      );
    } catch (err) {
      setChats((prev) =>
        prev.map((c) =>
          c.id === newChat.id
            ? { ...c, messages: [...c.messages, { role: "ai", text: "Error: " + err.message }] }
            : c
        )
      );
    }
  }

  async function runValidate() {
    setValidation(null);
    try {
      const res = await fetch(`${API_BASE}/validate/idea`, {
        method: "POST",
        headers,
        body: JSON.stringify({ idea }),
      });
      const data = await res.json();
      setValidation(data);
    } catch (err) {
      setValidation({ verdict: "error", novelty_score: 0, neighbors: [] });
    }
  }

  async function runSearch() {
    setSearchResults([]);
    try {
      const res = await fetch(`${API_BASE}/search/query`, {
        method: "POST",
        headers,
        body: JSON.stringify({ query: searchQuery, k: 5 }),
      });
      const data = await res.json();
      setSearchResults(data.hits || []);
    } catch (err) {
      setSearchResults([]);
    }
  }

  const baseTheme = darkMode
    ? "dark bg-gradient-to-br from-gray-900 via-purple-900 to-black text-gray-100"
    : "bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-gray-900";

  const cardTheme = darkMode ? "bg-gray-900 border-gray-700" : "bg-white/80 border-gray-200 backdrop-blur-lg";
  const buttonGradient = darkMode
    ? "bg-gradient-to-r from-purple-600 to-pink-600"
    : "bg-gradient-to-r from-indigo-500 to-purple-500";

  return (
    <div className={`flex min-h-screen transition-colors duration-500 ${baseTheme}`}>
      {/* Sidebar for chat history */}
      <aside className="w-64 border-r border-gray-300/50 dark:border-gray-800/50 p-4 space-y-4 hidden md:block">
        <h2 className="text-lg font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Chats
        </h2>
        <ul className="space-y-2 overflow-y-auto max-h-[80vh]">
          {chats.map((c) => (
            <li
              key={c.id}
              onClick={() => setActiveChat(c.id)}
              className={`cursor-pointer px-3 py-2 rounded-lg transition ${
                activeChat === c.id
                  ? `${buttonGradient} text-white`
                  : "hover:bg-purple-200/50 dark:hover:bg-purple-800/50"
              }`}
            >
              Chat {c.id}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center px-6 py-4 border-b border-gray-300/50 dark:border-gray-800/50">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            AI Propel
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`${buttonGradient} px-4 py-2 rounded-xl text-white shadow-md hover:opacity-90 transition`}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </header>

        {/* Tabs */}
        <nav className="flex justify-center space-x-6 py-4">
          {[
            { id: "chat", label: "Chatbot" },
            { id: "validate", label: "Idea Validation" },
            { id: "search", label: "Patent Search" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 font-semibold rounded-lg transition-colors duration-300 ${
                activeTab === tab.id
                  ? `${buttonGradient} text-white shadow-lg`
                  : "hover:bg-purple-200/50 dark:hover:bg-purple-800/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <main className="flex-1 px-6 max-w-4xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {activeTab === "chat" && (
              <motion.div
                key="chat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className={`${cardTheme} border shadow-xl rounded-2xl p-6 mb-8`}
              >
                <h2 className="text-xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-pink-500">
                  Chat with AI
                </h2>

                {/* Active Chat Messages */}
                <div className="h-64 overflow-y-auto mb-4 space-y-3">
                  {activeChat &&
                    chats
                      .find((c) => c.id === activeChat)?.messages.map((m, i) => (
                        <div
                          key={i}
                          className={`p-3 rounded-lg max-w-[80%] ${
                            m.role === "user"
                              ? `${buttonGradient} text-white ml-auto`
                              : "bg-gray-200 text-white dark:bg-gray-700"
                          }`}
                        >
                          {m.text}
                        </div>
                      ))}
                </div>

                <div className="flex gap-2">
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 border rounded-lg p-3 focus:outline-purple-500 bg-inherit"
                  />
                  <button
                    onClick={runChat}
                    className={`${buttonGradient} text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition`}
                  >
                    Send
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === "validate" && (
              <motion.div
                key="validate"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className={`${cardTheme} border shadow-xl rounded-2xl p-6 mb-8`}
              >
                <h2 className="text-xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
                  Validate Your Idea
                </h2>
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="Describe your idea..."
                  className="w-full border rounded-lg p-3 mb-3 focus:outline-purple-500 bg-inherit"
                />
                <button
                  onClick={runValidate}
                  className={`${buttonGradient} text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition`}
                >
                  Validate
                </button>
                {validation && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 p-4 border rounded-lg bg-white/60 dark:bg-gray-800/80 backdrop-blur"
                  >
                    <p>
                      Verdict: <b>{validation.verdict}</b> (score: {validation.novelty_score.toFixed(2)})
                    </p>
                    <h3 className="font-semibold mt-2">Closest Matches:</h3>
                    <ul className="list-disc ml-6 space-y-1">
                      {validation.neighbors.map((n, i) => (
                        <li key={i}>
                          <b>{n.id}</b>: {n.text} (dist {n.distance.toFixed(2)})
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            )}

            {activeTab === "search" && (
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className={`${cardTheme} border shadow-xl rounded-2xl p-6 mb-8`}
              >
                <h2 className="text-xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
                  Patent Search
                </h2>
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search patents by keywords"
                  className="w-full border rounded-lg p-3 mb-3 focus:outline-purple-500 bg-inherit"
                />
                <button
                  onClick={runSearch}
                  className={`${buttonGradient} text-white px-4 py-2 rounded-lg shadow hover:opacity-90 transition`}
                >
                  Search
                </button>
                {searchResults.length > 0 && (
                  <motion.ul
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 space-y-3"
                  >
                    {searchResults.map((hit, i) => (
                      <li key={i} className="p-4 border rounded-lg bg-white/60 dark:bg-gray-800/80 backdrop-blur shadow-sm">
                        <b>{hit.id}</b>: {hit.text}
                        <br />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          Distance {hit.distance.toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
