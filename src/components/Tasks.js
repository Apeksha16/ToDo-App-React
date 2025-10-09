import { useState } from "react";
import { Plus, Calendar, MoreHorizontal, Check } from "lucide-react";

const Tasks = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Review project proposal",
      description: "Review the Q4 project proposal and provide feedback",
      priority: "High",
      dueDate: "15/12/2024",
      done: false
    },
    {
      id: 2,
      title: "Team meeting preparation",
      description: "Prepare agenda and materials for team meeting",
      priority: "Normal",
      dueDate: "14/12/2024",
      done: true
    },
    {
      id: 3,
      title: "Update documentation",
      description: "Update the API documentation with new endpoints",
      priority: "Low",
      dueDate: "16/12/2024",
      done: false
    },
    {
      id: 4,
      title: "Code review session",
      description: "Review pull requests from the development team",
      priority: "High",
      dueDate: "15/12/2024",
      done: false
    }
  ]);

  const [activeTab, setActiveTab] = useState("All");

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    if (activeTab === "Pending") return !task.done;
    if (activeTab === "Done") return task.done;
    return true; // All
  });

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(task => task.done).length;
  const pendingTasks = totalTasks - doneTasks;

  return (
    <div className="min-h-screen bg-[#eef5ff] py-10">
      {/* Header - Center Aligned */}
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          {/* <div className="text-center flex-1"> */}
            {/* <h1 className="text-3xl font-bold bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] bg-clip-text text-transparent">
              My Tasks
            </h1> */}
            {/* <p className="text-gray-600 mt-2">Manage your daily tasks efficiently</p>
          </div> */}
          {/* <button className="bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] p-3 rounded-full text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5">
            <Plus size={20} />
          </button> */}
        </div>

        {/* Stats Cards - Center Aligned */}
        {/* <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="text-3xl font-extrabold text-slate-800">{totalTasks}</div>
            <div className="text-sm text-gray-500 mt-2">Total Tasks</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="text-3xl font-extrabold text-green-600">{doneTasks}</div>
            <div className="text-sm text-gray-500 mt-2">Completed</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="text-3xl font-extrabold text-orange-500">{pendingTasks}</div>
            <div className="text-sm text-gray-500 mt-2">Pending</div>
          </div>
        </div> */}

        {/* Tabs - Center Aligned */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl p-2 shadow-md flex gap-2">
            {["All", "Pending", "Done"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] text-white shadow-md"
                    : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                {tab} ({tab === "All" ? totalTasks : tab === "Pending" ? pendingTasks : doneTasks})
              </button>
            ))}
          </div>
        </div>

        {/* Task List - Center Aligned Content */}
        <div className="space-y-6">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-6xl mb-4 block">📝</span>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                {activeTab === "Pending" ? "No pending tasks!" : 
                 activeTab === "Done" ? "No completed tasks yet!" : 
                 "No tasks found!"}
              </h3>
              <p className="text-gray-500">
                {activeTab === "Pending" ? "Great job! All tasks are completed." : 
                 activeTab === "Done" ? "Complete some tasks to see them here." : 
                 "Add your first task to get started."}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
                  task.done
                    ? "bg-green-50 border-green-200 hover:border-green-300"
                    : "bg-white border-gray-200 hover:border-[#6a5ae0]"
                }`}
              >
                <div className="flex items-center gap-6">
                  {/* Enhanced Checkbox */}
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                      task.done
                        ? "bg-green-500 border-green-500 text-white hover:bg-green-600"
                        : "bg-white border-gray-300 hover:border-[#6a5ae0] hover:bg-[#6a5ae0] hover:text-white"
                    }`}
                    title={task.done ? "Mark as pending" : "Mark as done"}
                  >
                    {task.done ? <Check size={20} /> : ""}
                  </button>

                  {/* Task Content - Center Aligned */}
                  <div className="flex-1 text-center">
                    <h3 className={`text-xl font-bold mb-2 ${
                      task.done ? "line-through text-gray-500" : "text-gray-800"
                    }`}>
                      {task.title}
                    </h3>
                    
                    <p className={`text-sm mb-4 ${
                      task.done ? "line-through text-gray-400" : "text-gray-600"
                    }`}>
                      {task.description}
                    </p>

                    {/* Task Meta - Center Aligned */}
                    <div className="flex items-center justify-center gap-4">
                      {/* Priority Badge */}
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        task.priority === 'High' ? 'bg-red-100 text-red-800' :
                        task.priority === 'Normal' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {task.priority} Priority
                      </span>

                      {/* Due Date */}
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar size={14} className="mr-2" />
                        {task.dueDate}
                      </div>

                      {/* Status Badge */}
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        task.done
                          ? 'bg-green-100 text-green-800'
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {task.done ? (
                          <>
                            <Check size={12} className="mr-1" />
                            Completed
                          </>
                        ) : (
                          "⏳ Pending"
                        )}
                      </span>
                    </div>
                  </div>

                  {/* More Options */}
                  <button className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
