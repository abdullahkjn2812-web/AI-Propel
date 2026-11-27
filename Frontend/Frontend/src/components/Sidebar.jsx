import { PlusIcon } from "@heroicons/react/24/solid";
import Chats from "./Chats";

const SidebarItem = ({ feature, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex w-full items-center cursor-pointer space-x-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors
      ${isActive
        ? "bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white"
        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50"
      }`}
  >
    <feature.icon className="h-5 w-5 flex-shrink-0" />
    <span className="truncate">{feature.title}</span>
  </button>
);

const Sidebar = ({
  features,
  activeFeature,
  setActiveFeature,
  chats,
  setMessages,
  setSavePrompts,
  setIsActiveChat,
  activeChat,
  setCurrentChatIndex,
  setIsChatHistoryFeature,
}) => {
  const handleNewValidation = () => {
    setMessages([]);
    setSavePrompts({ uid: crypto.randomUUID(), prompts: [] });
    setIsActiveChat();
    setCurrentChatIndex();
  };

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-xl font-bold text-transparent">
          AI Propel
        </h1>
      </div>

      {/* Action Button */}
      <button
        onClick={handleNewValidation}
        className="mb-6 cursor-pointer flex w-full items-center justify-center space-x-2 rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"
      >
        <PlusIcon className="h-5 w-5" />
        <span>New Validation</span>
      </button>

      <nav className="space-y-1">
        {features.map((feature, index) => (
          <SidebarItem
            key={index}
            feature={feature}
            isActive={activeFeature === index}
            onClick={() => {
              setActiveFeature(index);
              setSavePrompts({ uid: crypto.randomUUID(), prompts: [] });
              setIsActiveChat();
              setCurrentChatIndex();
              setIsChatHistoryFeature(false);
            }}
          />
        ))}
      </nav>

      {/* Chat History */}
      <div className="mt-5 text-slate-400 dark:text-slate-500 cursor-default">Chats</div>
      <div id="chatarea" className="flex-grow pr-2 overflow-y-scroll">
        <Chats
          chats={chats}
          setMessages={setMessages}
          activeChat={activeChat}
          setIsActiveChat={setIsActiveChat}
          setSavePrompts={setSavePrompts}
          setCurrentChatIndex={setCurrentChatIndex}
          setActiveFeature={setActiveFeature}
          setIsChatHistoryFeature={setIsChatHistoryFeature}
        />
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 dark:text-slate-600">
        <p>&copy; {new Date().getFullYear()} AI Propel</p>
      </div>
    </aside>
  );
};

export default Sidebar;
