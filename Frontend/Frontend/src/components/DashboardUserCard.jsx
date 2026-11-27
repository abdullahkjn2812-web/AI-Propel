import { FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { MdClose } from "react-icons/md";

const DashboardUserCard = ({ username, email, onLogout, onClose }) => {
    return (
        <div className="w-full max-w-sm mx-auto bg-white/80 dark:bg-slate-800/90 dark:border-slate-700 backdrop-blur-sm shadow-md rounded-l-2xl rounded-tr-2xl border border-slate-200 p-6 flex flex-col gap-2 justify-center space-x-4">
            <div onClick={onClose} className="absolute top-4 right-0">
                <MdClose size={24} className="text-slate-500 dark:text-slate-400 cursor-pointer" />
            </div>
            <div className="flex flex-col gap-2 items-center justify-center">
                <div>
                    <p className="text-lg text-slate-500 dark:text-slate-300">
                        {email}
                    </p>
                </div>
                <div>
                    <FaUserCircle className="w-20 h-20 text-slate-500 dark:text-slate-400" />
                </div>
                <div className="text-xl text-slate-500 dark:text-slate-300">
                    Hi, {username}!
                </div>
            </div>
            <div className="h-[1px] w-full bg-slate-200 dark:bg-slate-700"></div>
            <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm 
                   bg-gradient-to-r text-slate-500 dark:text-slate-300 cursor-pointer
                   hover:text-white rounded-md font-semibold 
                   hover:from-indigo-600 hover:to-purple-600 transition"
            >
                <FiLogOut className="w-4 h-4" />
                Sign Out
            </button>
        </div>
    );
};

export default DashboardUserCard;
