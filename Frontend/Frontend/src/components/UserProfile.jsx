import { useState } from "react";

const UserProfile = ({ username, email, handleDashboardUserCard }) => {
    const [isShow, setIsShow] = useState(false)
    const initial = username?.charAt(0)?.toUpperCase() || 'A';

    const handleMouseOver = () => {
        setIsShow(!isShow)
    }

    const handleMouseLeave=()=>{
        setIsShow(!isShow)
    }

    return (
        <div className="cursor-pointer">
            <div onClick={handleDashboardUserCard} onMouseLeave={handleMouseLeave} onMouseOver={handleMouseOver}
                className={`h-9 w-9 rounded-full bg-gradient-to-r
              from-indigo-500 to-purple-500 flex items-center justify-center
               text-white font-bold text-sm flex-shrink-0`}>
                {initial}
            </div>
            {isShow && (
                <div className='absolute top-12 right-5 bg-white/80 shadow-sm 
                 p-2 rounded-l-md rounded-br-md z-50 transition-all ease-in-out duration-100'>
                    <div className='text-sm'>{username}</div>
                    <div className='text-sm'>{email}</div>
                </div>
            )}
        </div>
    );
};


export default UserProfile;