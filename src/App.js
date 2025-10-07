import ReactDOM from "react-dom/client";
import Login from "./components/Login";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import Signup from "./components/Signup";
import ForgotPassword from "./components/ForgotPassword";
import Dashboard from "./components/Dashboard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";
import { LoginContext } from "./utils/context";

const AppLayout = () => {
const [isLoggedIn, setIsLoggedIn]= useState(false);
const setLogin = (value = false) => setIsLoggedIn(value);

useEffect(()=>{
  let checkLogin = sessionStorage.getItem("isLogin");
  if (checkLogin == "y")
  {
    setLogin(true);
  }
},[isLoggedIn])

  return (
    <LoginContext.Provider value={{isLoggedIn, setLogin}}>
      {isLoggedIn && <Header/>}
      <Outlet/>
      {isLoggedIn && <Footer/>}
    </LoginContext.Provider>
  );
};



const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/forgotpassword",
        element: <ForgotPassword />,
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
