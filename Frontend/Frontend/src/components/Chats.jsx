

const Chats = ({ chats }) => {
    const handleSelectChat = (idx) => {
        console.log(chats[idx])
    }
    return (

        <div className="">
            {
                chats.map((chat, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSelectChat(idx)}
                        className={`flex w-full items-center space-x-3 rounded-lg cursor-pointer px-3 py-2  text-left text-sm font-normal transition-colors
      ${false
                                ? 'bg-slate-200 text-black'
                                : 'text-black hover:bg-slate-100'
                            }`}
                    >
                        <span className="truncate">{chat.prompts[chat.prompts.length-1].userPrompt}</span>
                    </button>
                ))
            }
        </div>

    )
}


export default Chats;