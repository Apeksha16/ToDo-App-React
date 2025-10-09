import { Home, CheckSquare, Plus, Clock, User, Sparkles } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { 
      name: "home", 
      path: "/dashboard", 
      icon: Home, 
      label: "Home",
      activeColor: "text-[#6a5ae0]",
      bgColor: "bg-[#6a5ae0]/10"
    },
    { 
      name: "tasks", 
      path: "/tasks", 
      icon: CheckSquare, 
      label: "Tasks",
      activeColor: "text-green-600",
      bgColor: "bg-green-100"
    },
    { 
      name: "add", 
      path: "/add", 
      icon: Plus, 
      label: "Add",
      activeColor: "text-white",
      bgColor: "bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff]"
    },
    { 
      name: "history", 
      path: "/history", 
      icon: Clock, 
      label: "History",
      activeColor: "text-orange-600",
      bgColor: "bg-orange-100"
    },
    { 
      name: "profile", 
      path: "/profile", 
      icon: User, 
      label: "Profile",
      activeColor: "text-blue-600",
      bgColor: "bg-blue-100"
    },
  ];

  const isActive = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/" || location.pathname === "/dashboard";
    }
    return location.pathname === path;
  };

  return (
    <>
      {/* Spacer to prevent content from being hidden behind fixed footer */}
      <div className="h-20"></div>
      
      {/* Enhanced Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl border-t border-gray-200/50 z-50">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent pointer-events-none"></div>
        
        {/* Navigation Container */}
        <div className="relative px-4 py-3">
          <div className="flex justify-around items-center max-w-md mx-auto">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const active = isActive(item.path);
              
              return item.name === "add" ? (
                // Special Add Button
                <div key={item.name} className="relative">
                  <button
                    onClick={() => navigate(item.path)}
                    className="relative bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] text-white rounded-2xl p-4 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 group"
                  >
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] rounded-2xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Icon with sparkle effect */}
                    <div className="relative flex items-center justify-center">
                      <IconComponent size={24} className="relative z-10" />
                      <Sparkles size={12} className="absolute -top-1 -right-1 text-white/70 animate-pulse" />
                    </div>
                  </button>
                  
                  {/* Floating label */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    {item.label}
                  </div>
                </div>
              ) : (
                // Regular Navigation Items
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`relative flex flex-col items-center p-3 rounded-xl transition-all duration-300 group ${
                    active ? 'transform -translate-y-1' : 'hover:-translate-y-0.5'
                  }`}
                >
                  {/* Active background indicator */}
                  {active && (
                    <div className={`absolute inset-0 ${item.bgColor} rounded-xl opacity-20 scale-110`}></div>
                  )}
                  
                  {/* Icon container */}
                  <div className={`relative p-2 rounded-lg transition-all duration-300 ${
                    active 
                      ? `${item.bgColor} shadow-lg` 
                      : 'group-hover:bg-gray-100'
                  }`}>
                    <IconComponent 
                      size={22} 
                      className={`transition-colors duration-300 ${
                        active 
                          ? item.activeColor 
                          : 'text-gray-400 group-hover:text-gray-600'
                      }`} 
                    />
                  </div>
                  
                  {/* Label */}
                  <span className={`text-xs mt-1 font-medium transition-colors duration-300 ${
                    active 
                      ? item.activeColor 
                      : 'text-gray-400 group-hover:text-gray-600'
                  }`}>
                    {item.label}
                  </span>
                  
                  {/* Active indicator dot */}
                  {active && (
                    <div className={`absolute -bottom-1 w-1 h-1 ${item.activeColor.replace('text-', 'bg-')} rounded-full`}></div>
                  )}
                  
                  {/* Hover tooltip */}
                  <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    {item.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Bottom safe area for mobile devices */}
        <div className="h-safe-area-inset-bottom bg-white/95"></div>
      </div>
    </>
  );
};

export default Footer;
