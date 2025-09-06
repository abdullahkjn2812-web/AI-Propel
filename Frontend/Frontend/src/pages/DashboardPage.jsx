import Dashboard from "../components/Dashboard";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DashBoardPage = () => {
    const [isSignin, setIsSignin] = useState(false);
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const navigate = useNavigate();


    useEffect(() => {
        const getProfile = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setIsSignin(false);
                navigate('/')
                return;
            }
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/profile`,
                    {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            "Authorization": `Bearer ${token}`,
                        },
                    }
                )

                const result = await response.json();
                if (result.success) {
                    localStorage.setItem("user", JSON.stringify(result.user));
                    setUsername(result.user.name);
                    setEmail(result.user.email)
                    document.title=`Dashboard`
                    setIsSignin(true);
                } else {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    setIsSignin(false);
                    navigate('/')
                }
            } catch (error) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setIsSignin(false);
                navigate('/')
            }
        }

        getProfile();
    }, [])

    

    return (
        <div>
            {isSignin &&
                <Dashboard username={username} email={email} />
            }
        </div>
    )
}


export default DashBoardPage;