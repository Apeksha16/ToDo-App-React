import { FiLogOut } from "react-icons/fi";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const Dashboard = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Main container with left/right space */}
      <div className="max-w-4xl mx-auto">
        {/* Navbar */}
        <div className="bg-white flex items-center justify-between px-6 py-4 shadow-md rounded-2xl mt-4">
          {/* Left Section */}
          <div className="flex items-center space-x-3">
            <div className="bg-purple-700 p-2 rounded-xl flex items-center justify-center">
              <FaStar size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-purple-700">TaskFlow</h1>
              <p className="text-gray-500 text-sm">Good afternoon, Apeksha!</p>
            </div>
          </div>
          {/* Right Section (Logout Button) */}
          <button className="hover:bg-gray-100 p-2 rounded-full">
            <Link to="/login">
              <FiLogOut size={22} className="text-gray-600" />
            </Link>
          </button>
        </div>
        {/* Content Section */}
        <div className="p-6 bg-purple-700 text-white m-6 rounded-2xl">
          <p className="text-lg font-medium">🔥 7 </p>
          <p className="m-2">Day Streak</p>
          <p className="flex items-center justify-center m-2">
            3 of 5 tasks completed today
          </p>
          <p className="flex items-center justify-center ">
            You're doing great! Keep it up 💪🏻
          </p>
        </div>
        {/* Stats */}
        <div className="flex items-center justify-center">
          <div className="bg-white p-12 m-4 rounded-xl">
            <h1 className=" flex items-center justify-center font-extrabold">2</h1>
            <p className=" flex items-center justify-center m-2">Total</p>
          </div>
          <div className="bg-white p-12 m-4 rounded-xl">
            <h1 className=" flex items-center justify-center text-green-600 font-extrabold">1</h1>
            <p className=" flex items-center justify-center m-2">Done</p>
          </div>
          <div className="bg-white p-12 m-4 rounded-xl">
            <h1 className=" flex items-center justify-center text-red-600 font-extrabold">1</h1>
            <p className=" flex items-center justify-center m-2">Left</p>
          </div>
        </div>
        {/* Today's Focus */}
        <div className="bg-white p-6 rounded-2xl shadow-md mt-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="font-semibold">🎯 Today's Focus</h1>
            <button className="text-purple-600 text-sm font-medium">View All</button>
          </div>
          <div className="p-4 rounded-xl mb-3 bg-green-50">
            <label className="flex items-center space-x-3">
              <input type="checkbox" checked readOnly className="w-4 h-4" />
              <span className="line-through text-gray-500">Review project proposal</span>
            </label>
            <div className="flex justify-between mt-2 items-center">
              <span className="px-2 py-0.5 text-xs rounded-md bg-red-500 text-white">High</span>
              <p className="text-sm text-gray-600">Due today</p>
            </div>
          </div>
          <div className="p-4 rounded-xl mb-3 bg-red-50">
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="w-4 h-4" />
              <span className="font-medium">Team meeting prep</span>
            </label>
            <div className="flex justify-between mt-2 items-center">
              <span className="px-2 py-0.5 text-xs rounded-md bg-gray-200 text-gray-700">Low</span>
              <p className="text-sm text-gray-600"></p>
            </div>
          </div>
          <div className="p-4 rounded-xl mb-3 bg-red-50">
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="w-4 h-4" />
              <span className="font-medium">Write daily journal</span>
            </label>
            <div className="flex justify-between mt-2 items-center">
              <span className="px-2 py-0.5 text-xs rounded-md bg-red-500 text-white">High</span>
              <p className="text-sm text-gray-600">Due tomorrow</p>
            </div>
          </div>
        </div>
  {/* This Week */}
  <div className="bg-white p-6 rounded-2xl shadow-md mt-6 mb-24">
          <h1 className="font-semibold mb-4">📊 This Week</h1>
          <div className="space-y-4">
            {/* Monday */}
            <div>
              <div className="flex justify-between">
                <p className="text-sm text-gray-500">Mon</p>
                <p className="text-sm">5/5</p>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                <div className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-400" style={{ width: "100%" }} />
              </div>
            </div>
            {/* Tuesday */}
            <div>
              <div className="flex justify-between">
                <p className="text-sm text-gray-500">Tue</p>
                <p className="text-sm">4/5</p>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                <div className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-400" style={{ width: "80%" }} />
              </div>
            </div>
            {/* Wednesday */}
            <div>
              <div className="flex justify-between">
                <p className="text-sm text-gray-500">Wed</p>
                <p className="text-sm">3/5</p>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
                <div className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-400" style={{ width: "60%" }} />
              </div>
            </div>
          </div>
        </div>
        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg flex justify-around items-center py-3 rounded-t-2xl max-w-4xl mx-auto">
          <button className="flex flex-col items-center text-purple-600" aria-label="home">
            <span className="text-lg">🏠</span>
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center text-gray-600" aria-label="tasks">
            <span className="text-lg">🗂️</span>
            <span className="text-xs">Tasks</span>
          </button>
          <button className="bg-purple-600 p-4 rounded-full text-white -mt-8 shadow-lg" aria-label="create-task">+</button>
          <button className="flex flex-col items-center text-gray-600" aria-label="history">
            <span className="text-lg">⏱️</span>
            <span className="text-xs">History</span>
          </button>
          <button className="flex flex-col items-center text-gray-600" aria-label="profile">
            <span className="text-lg">👤</span>
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
