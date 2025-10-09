import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../utils/context";
import { useContext } from "react";

const Header = () => {
    const {isLoggedIn, setLogin} = useContext(LoginContext);
    const navigate = useNavigate();
    
    const handleLogout = () => {
        sessionStorage.removeItem("isLogin");
        navigate('/login');
        setLogin(false);
    }

    return(
        <header className="bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-lg sticky top-0 z-40">
            <div className="max-w-4xl mx-auto flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6a5ae0] to-[#8a6cff] flex items-center justify-center shadow-lg">
                        <span className="text-white text-2xl">🎯</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] bg-clip-text text-transparent">
                            TaskFlow
                        </h1>
                        <p className="text-sm text-gray-600">Good evening, John!</p>
                    </div>
                </div>

                <button 
                    onClick={handleLogout} 
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 transition-all duration-200 hover:shadow-md"
                >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-medium">Logout</span>
                </button>
            </div>
        </header>
    )
}

export default Header;