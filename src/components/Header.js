import { FiLogOut } from "react-icons/fi";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../utils/context";
import { useContext } from "react";

const Header = ()=>{
    const {isLoggedIn, setLogin} = useContext(LoginContext);
    const navigate = useNavigate();
    const handleLogout = () =>{
    sessionStorage.removeItem("isLogin");
    navigate('/login');
    setLogin(false);

    }
return(
 <header className="bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-3xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-md">
            <span className="text-yellow-300 text-xl">✨</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-indigo-600">TaskFlow</h1>
            <p className="text-sm text-gray-500">Good evening, John!</p>
          </div>
        </div>

        <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-gray-100 transition">
          <LogOut className="w-5 h-5 text-gray-700" />
        </button>
      </div>
    </header>
    )
}

export default Header;