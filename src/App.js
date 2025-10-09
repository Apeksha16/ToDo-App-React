import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet, Navigate } from "react-router";
import { useEffect, useState } from "react";
import { LoginContext } from "./utils/context";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ForgotPassword from "./components/ForgotPassword";
import Dashboard from "./components/Dashboard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import History from "./components/History";
import Profile from "./components/Profile";


const AppLayout = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const setLogin = (value = false) => {
    setIsLoggedIn(value);
    sessionStorage.setItem("isLogin", value ? "y" : "n");
  };

  useEffect(() => {
    const checkLogin = sessionStorage.getItem("isLogin");
    if (checkLogin === "y") {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <LoginContext.Provider value={{ isLoggedIn, setLogin }}>
      {isLoggedIn && <Header />}
      <Outlet />
      {isLoggedIn && <Footer />}
    </LoginContext.Provider>
  );
};

const ProtectedRoute = ({ isLoggedIn, children }) => {
  let login = sessionStorage.getItem("isLogin")
  if (login!="y") {
    return <Navigate to="/login" replace />;
  }
  return children;
};


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      // Public routes
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/forgotpassword", element: <ForgotPassword /> },

      // Protected routes
      {
        path: "/",
        element: (
          <ProtectedRoute isLoggedIn={sessionStorage.getItem("isLogin") === "y"}>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard",
        element: (
          <ProtectedRoute isLoggedIn={sessionStorage.getItem("isLogin") === "y"}>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/tasks",
        element: (
          <ProtectedRoute isLoggedIn={sessionStorage.getItem("isLogin") === "y"}>
            <Tasks />
          </ProtectedRoute>
        ),
      },
      {
        path: "/add",
        element: (
          <ProtectedRoute isLoggedIn={sessionStorage.getItem("isLogin") === "y"}>
            <AddTask />
          </ProtectedRoute>
        ),
      },
      {
        path: "/history",
        element: (
          <ProtectedRoute isLoggedIn={sessionStorage.getItem("isLogin") === "y"}>
            <History />
          </ProtectedRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoute isLoggedIn={sessionStorage.getItem("isLogin") === "y"}>
            <Profile />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
