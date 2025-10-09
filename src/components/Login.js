import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { callApi } from "../utils/api";
import { LoginContext } from "../utils/context";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const {isLoggedIn, setLogin} = useContext(LoginContext);

  const checkValidations = () => {

    if (!email.endsWith("@email.com")) {
      setError("Enter a valid Email address.");
    } else if (password.length < 4) {
      setError("Password must be at least 4 characters.");
    } else {
      setError("");
      // navigate("/dashboard");
      handleLogin();

    }
  };

  const handleLogin = async () => {

    let req = { email, password };
    const getResponseFromApi = await callApi("https://todoapp-f6d7.onrender.com/api/auth/login", req);
    console.log(getResponseFromApi);
    if(getResponseFromApi.status ===true && getResponseFromApi.data.status === true){
      sessionStorage.setItem("isLogin","y");
           navigate("/dashboard");
      setLogin(true);
    }
    else if(getResponseFromApi.status === false){
       setError("Something went wrong, Please try again!");
    }
    else {
      setError(getResponseFromApi.data.message);
    }
  };  



  return (
    <div className="min-h-screen bg-[#eef5ff] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-3xl">🎯</span>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] bg-clip-text text-transparent">
                TaskFlow
              </h1>
            </div>
            <p className="text-gray-600">Your personal productivity companion</p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <input
                className="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-[#6a5ae0] focus:outline-none transition-colors duration-200 bg-gray-50 focus:bg-white"
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>
            
            <div>
              <input
                className="w-full h-12 px-4 border-2 border-gray-200 rounded-xl focus:border-[#6a5ae0] focus:outline-none transition-colors duration-200 bg-gray-50 focus:bg-white"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <button
              className="w-full h-12 bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] text-white font-semibold rounded-xl hover:from-[#5a4ad0] hover:to-[#7a5cef] transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
              onClick={checkValidations}
            >
              Sign In
            </button>
          </div>

          {/* Links */}
          <div className="space-y-3 text-center">
            <Link 
              to="/ForgotPassword" 
              className="block text-[#6a5ae0] hover:text-[#5a4ad0] font-medium transition-colors duration-200"
            >
              Forgot password?
            </Link>
            
            <p className="text-gray-600">
              No account?{" "}
              <Link 
                to="/Signup" 
                className="text-[#6a5ae0] hover:text-[#5a4ad0] font-semibold transition-colors duration-200"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Subtle glow effect */}
        <div className="absolute inset-x-4 -bottom-3 h-6 rounded-2xl blur-xl opacity-20 bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] pointer-events-none" />
      </div>
    </div>
  );
};

export default Login;
