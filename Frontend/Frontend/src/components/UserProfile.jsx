import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

const UserProfile = ({ username, email, handleDashboardUserCard }) => {
    const [isShow, setIsShow] = useState(false)
    const { isDark, toggleTheme } = useTheme();
    const initial = username?.charAt(0)?.toUpperCase() || 'A';

    const handleMouseOver = () => {
        setIsShow(!isShow)
    }

    const handleMouseLeave = () => {
        setIsShow(!isShow)
    }

    return (
        <div className="flex items-center gap-3">
            {/* Dark / Light mode toggle */}
            <button
                onClick={toggleTheme}
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none
                    ${isDark ? 'bg-indigo-600' : 'bg-slate-300'}`}
            >
                <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full flex items-center justify-center
                        text-xs shadow-md transition-transform duration-300 bg-white
                        ${isDark ? 'translate-x-6' : 'translate-x-0'}`}
                >
                    {isDark ? '🌙' : '☀️'}
                </span>
            </button>

            {/* Avatar circle */}
            <div className="cursor-pointer">
                <div onClick={handleDashboardUserCard} onMouseLeave={handleMouseLeave} onMouseOver={handleMouseOver}
                    className={`h-9 w-9 rounded-full bg-gradient-to-r
                  from-indigo-500 to-purple-500 flex items-center justify-center
                   text-white font-bold text-sm flex-shrink-0`}>
                    {initial}
                </div>
                {isShow && (
                    <div className='absolute top-12 right-5 bg-white/80 dark:bg-slate-800/90 dark:text-slate-200 shadow-sm 
                     p-2 rounded-l-md rounded-br-md z-50 transition-all ease-in-out duration-100'>
                        <div className='text-sm'>{username}</div>
                        <div className='text-sm'>{email}</div>
                    </div>
                )}
            </div>
        </div>
    );
};


export default UserProfile;