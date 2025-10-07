import { Home, CheckSquare, Plus, Clock, User } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [active, setActive] = useState("home");

  const navItems = [
    { name: "home", icon: <Home size={22} />, label: "Home" },
    { name: "tasks", icon: <CheckSquare size={22} />, label: "Tasks" },
    { name: "add", icon: <Plus size={26} />, label: "" },
    { name: "history", icon: <Clock size={22} />, label: "History" },
    { name: "profile", icon: <User size={22} />, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md border-t border-gray-100 py-2 flex justify-around items-center z-50">
      {navItems.map((item) =>
        item.name === "add" ? (
          <button
            key={item.name}
            className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full p-4 shadow-lg -mt-8"
          >
            {item.icon}
          </button>
        ) : (
          <button
            key={item.name}
            onClick={() => setActive(item.name)}
            className={`flex flex-col items-center text-sm transition-colors ${
              active === item.name ? "text-indigo-600" : "text-gray-400"
            }`}
          >
            {item.icon}
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        )
      )}
    </div>
  );
};

export default Footer;
