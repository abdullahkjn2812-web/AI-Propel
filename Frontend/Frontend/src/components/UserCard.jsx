import { FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

const UserCard = ({ email, onLogout }) => {
    return (
        <div className="w-full  max-w-sm mx-auto bg-white/80 backdrop-blur-sm shadow-md rounded-2xl border border-slate-200 p-6 flex flex-col gap-2 justify-center space-x-4">
            <div className="flex items-center gap-2">
                <div>
                    <FaUserCircle className="w-14 h-14 text-slate-500" />
                </div>
                <div >
                    <p className="text-sm text-slate-500">
                        {email}
                    </p>
                </div>
            </div>
             <div className="h-[1px] w-full bg-slate-200"></div>
            <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm 
                   bg-gradient-to-r  text-slate-500 cursor-pointer
                   hover:text-white rounded-md font-semibold 
                   hover:from-indigo-600 hover:to-purple-600 transition"
            >
                <FiLogOut className="w-4 h-4" />
                Logout
            </button>
        </div>
    );
};

export default UserCard;
