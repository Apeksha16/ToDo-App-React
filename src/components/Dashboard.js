import { useState } from "react";
import { LogOut } from "lucide-react";

const Dashboard = () => {
  // local UI state for the tasks
  const [tasks, setTasks] = useState([
    { id: 1, title: "Review project proposal", priority: "High", due: "Due today", done: false },
    { id: 2, title: "Team meeting prep", priority: "Normal", due: "Due today", done: true },
    { id: 3, title: "Update documentation", priority: "Low", due: "Due tomorrow", done: false },
  ]);

  const toggleDone = (id) => {
    setTasks((prev) => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  // Calculate dynamic stats
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(task => task.done).length;
  const pendingTasks = totalTasks - doneTasks;
  const completionPercentage = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#eef5ff] py-10">
   

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 space-y-8">
        {/* Top Gradient Card */}
        <div className="relative mb-8">
          <div className="bg-gradient-to-br from-[#6a5ae0] to-[#8a6cff] rounded-2xl p-8 text-white shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-4">
                  <span className="text-3xl">🔥</span>
                  <div>
                    <div className="text-3xl font-extrabold">7</div>
                    <div className="text-sm text-indigo-100">Day streak</div>
                  </div>
                </div>
              </div>
              <div className="w-24 h-24 flex items-center justify-center">
                {/* Dynamic circular percentage */}
                <svg width="96" height="96" viewBox="0 0 96 96" className="block">
                  <circle cx="48" cy="48" r="40" stroke="#dfe7fb" strokeWidth="8" fill="none" />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#ffffff"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * completionPercentage) / 100}
                    transform="rotate(-90 48 48)"
                    style={{ opacity: 0.95 }}
                  />
                  <text x="50%" y="50%" dy="0.35em" textAnchor="middle" fontWeight="700" fill="white" fontSize="16">
                    {completionPercentage}%
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-8 text-center">
              <div className="text-white font-semibold text-lg">{doneTasks} of {totalTasks} tasks completed today</div>
              <div className="text-indigo-200 text-sm mt-2">
                {completionPercentage === 100 ? "Amazing! All tasks completed! 🎉" : 
                 completionPercentage >= 75 ? "You're doing great! Keep it up 💪" :
                 completionPercentage >= 50 ? "Good progress! You're halfway there 👍" :
                 "Let's get started! You've got this 🚀"}
              </div>
            </div>
          </div>

          {/* Subtle glow effect */}
          <div className="absolute inset-x-6 -bottom-3 h-6 rounded-2xl blur-xl opacity-25 bg-gradient-to-br from-[#6a5ae0] to-[#8a6cff]" />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-xl text-center hover:shadow-2xl transition-all duration-200 hover:-translate-y-1">
            <div className="text-3xl font-extrabold text-slate-800">{totalTasks}</div>
            <div className="text-sm text-gray-500 mt-2">Total Tasks</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl text-center hover:shadow-2xl transition-all duration-200 hover:-translate-y-1">
            <div className="text-3xl font-extrabold text-green-600">{doneTasks}</div>
            <div className="text-sm text-gray-500 mt-2">Completed</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl text-center hover:shadow-2xl transition-all duration-200 hover:-translate-y-1">
            <div className="text-3xl font-extrabold text-orange-500">{pendingTasks}</div>
            <div className="text-sm text-gray-500 mt-2">Pending</div>
          </div>
        </div>

        {/* Today's Focus */}
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎯</span>
              <h3 className="text-xl font-semibold text-slate-800">Today's Focus</h3>
            </div>
            <button className="text-sm text-[#6a5ae0] hover:text-[#5a4ad0] font-medium transition-colors duration-200">
              View All
            </button>
          </div>

          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`rounded-xl p-4 border-2 transition-all duration-200 hover:shadow-lg ${
                  task.done 
                    ? "bg-green-50 border-green-200 hover:border-green-300" 
                    : "bg-red-50 border-red-200 hover:border-red-300"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Enhanced checkbox */}
                  <button
                    onClick={() => toggleDone(task.id)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                      task.done 
                        ? "bg-green-500 border-green-500 text-white hover:bg-green-600" 
                        : "bg-white border-gray-300 hover:border-[#6a5ae0] hover:bg-[#6a5ae0] hover:text-white"
                    }`}
                    title={task.done ? "Mark as pending" : "Mark as done"}
                  >
                    {task.done ? "✓" : ""}
                  </button>

                  <div className="flex-1">
                    <div className={`font-semibold text-lg ${
                      task.done ? "line-through text-gray-500" : "text-slate-800"
                    }`}>
                      {task.title}
                    </div>

                    <div className="mt-2 flex items-center gap-3">
                      {/* Priority Badge */}
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        task.priority === 'High' ? 'bg-red-100 text-red-800 border border-red-200' :
                        task.priority === 'Normal' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                        'bg-blue-100 text-blue-800 border border-blue-200'
                      }`}>
                        {task.priority} Priority
                      </span>

                      {/* Due Date */}
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        📅 {task.due}
                      </span>

                      {/* Status Badge */}
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                        task.done 
                          ? 'bg-green-100 text-green-800 border-green-200' 
                          : 'bg-orange-100 text-orange-800 border-orange-200'
                      }`}>
                        {task.done ? '✅ Completed' : '⏳ Pending'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* This Week Progress */}
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <h3 className="text-xl font-semibold text-slate-800">This Week</h3>
            </div>
          </div>

          <div className="space-y-5">
            {/* Monday */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Monday</span>
                <span className="text-sm font-semibold text-green-600">5/5</span>
              </div>
              <div className="w-full h-4 rounded-full bg-gray-200 overflow-hidden">
                <div 
                  style={{ width: "100%" }} 
                  className="h-full rounded-full bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] transition-all duration-500"
                />
              </div>
            </div>

            {/* Tuesday */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Tuesday</span>
                <span className="text-sm font-semibold text-slate-600">4/5</span>
              </div>
              <div className="w-full h-4 rounded-full bg-gray-200 overflow-hidden">
                <div 
                  style={{ width: "80%" }} 
                  className="h-full rounded-full bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] transition-all duration-500"
                />
              </div>
            </div>

            {/* Wednesday */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Wednesday</span>
                <span className="text-sm font-semibold text-slate-600">3/5</span>
              </div>
              <div className="w-full h-4 rounded-full bg-gray-200 overflow-hidden">
                <div 
                  style={{ width: "60%" }} 
                  className="h-full rounded-full bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
