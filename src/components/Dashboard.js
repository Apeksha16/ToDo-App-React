import React, { useState } from "react";
import { LogOut } from "lucide-react";

const Dashboard = () => {
  // local UI state for the two tasks
  const [tasks, setTasks] = useState([
    { id: 1, title: "Review project proposal", priority: "High", due: "Due today", done: false },
    { id: 2, title: "Team meeting prep", priority: "Normal", due: "Due today", done: true },
  ]);

  const toggleDone = (id) => {
    setTasks((prev) => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <div className="min-h-screen bg-[#eef5ff] py-10">
      <div className="max-w-xl mx-auto px-6 space-y-8">
        {/* Top Gradient Card */}
        <div className="relative">
          <div className="bg-gradient-to-br from-[#6a5ae0] to-[#8a6cff] rounded-2xl p-6 text-white shadow-xl">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🔥</span>
                  <div>
                    <div className="text-2xl font-extrabold">7</div>
                    <div className="text-sm text-indigo-100">Day streak</div>
                  </div>
                </div>
              </div>
              <div className="w-20 h-20 flex items-center justify-center">
                {/* static circular percentage */}
                <svg width="80" height="80" viewBox="0 0 80 80" className="block">
                  <circle cx="40" cy="40" r="34" stroke="#dfe7fb" strokeWidth="8" fill="none" />
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    stroke="#ffffff"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="213.6"
                    strokeDashoffset="106.8"
                    transform="rotate(-90 40 40)"
                    style={{ opacity: 0.95 }}
                  />
                  <text x="50%" y="50%" dy="0.35em" textAnchor="middle" fontWeight="700" fill="white" fontSize="14">
                    50%
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-6 text-center">
              <div className="text-white font-semibold">3 of 5 tasks completed today</div>
              <div className="text-indigo-200 text-sm mt-1">You're doing great! Keep it up 💪</div>
            </div>
          </div>

          {/* subtle glow under card */}
          <div className="absolute inset-x-6 -bottom-3 h-6 rounded-2xl blur-xl opacity-25 bg-gradient-to-br from-[#6a5ae0] to-[#8a6cff]" />
        </div>

        {/* Small Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-2xl font-extrabold text-slate-800">2</div>
            <div className="text-sm text-gray-500 mt-1">Total</div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-2xl font-extrabold text-green-600">1</div>
            <div className="text-sm text-gray-500 mt-1">Done</div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-md text-center">
            <div className="text-2xl font-extrabold text-orange-500">1</div>
            <div className="text-sm text-gray-500 mt-1">Left</div>
          </div>
        </div>

        {/* Today's Focus (interactive checkboxes) */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span>🎯</span>
              <h3 className="font-semibold text-slate-800">Today's Focus</h3>
            </div>
            <a className="text-sm text-[#7b44ff] cursor-pointer">View All</a>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`rounded-lg p-3 border ${
                  task.done ? "bg-[#f0fff4] border-[#e6f9ec]" : "bg-[#fff5f6] border-[#ffe8ea]"
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* checkbox */}
                  <button
                    onClick={() => toggleDone(task.id)}
                    aria-pressed={task.done}
                    className={`w-6 h-6 rounded-sm flex items-center justify-center border ${
                      task.done ? "bg-green-500 border-green-500 text-white" : "bg-white border-gray-300"
                    } focus:outline-none`}
                    title={task.done ? "Mark as not done" : "Mark as done"}
                  >
                    {task.done ? "✓" : ""}
                  </button>

                  <div className="flex-1">
                    <div className={`font-medium text-slate-800 ${task.done ? "line-through opacity-60" : ""}`}>
                      {task.title}
                    </div>

                    <div className="mt-2 flex items-center gap-3 text-xs">
                      {!task.done && (
                        <>
                          <span className="inline-block bg-[#ffd6d9] text-[#ff5b6e] rounded-full px-2 py-0.5">
                            {task.priority}
                          </span>
                          <span className="text-gray-400">{task.due}</span>
                        </>
                      )}

                      {task.done && (
                        <span className="inline-block bg-[#e6fff0] text-green-600 rounded-full px-2 py-0.5">
                          ✓ Done
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* This Week Card (static) */}
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span>📊</span>
              <h3 className="font-semibold text-slate-800">This Week</h3>
            </div>
          </div>

          <div className="space-y-4">
            {/* Mon */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">Mon</span>
                <span className="text-sm font-medium text-green-600">5/5</span>
              </div>
              <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
                <div style={{ width: "100%" }} className="h-full rounded-full bg-gradient-to-r from-[#7b44ff] to-[#4aa3ff]" />
              </div>
            </div>

            {/* Tue */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">Tue</span>
                <span className="text-sm font-medium text-slate-600">4/5</span>
              </div>
              <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
                <div style={{ width: "80%" }} className="h-full rounded-full bg-gradient-to-r from-[#7b44ff] to-[#4aa3ff]" />
              </div>
            </div>

            {/* Wed */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">Wed</span>
                <span className="text-sm font-medium text-slate-600">3/5</span>
              </div>
              <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
                <div style={{ width: "60%" }} className="h-full rounded-full bg-gradient-to-r from-[#7b44ff] to-[#4aa3ff]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
