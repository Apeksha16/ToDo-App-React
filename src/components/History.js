import { useState } from "react";
import { Check, Filter, Calendar, Clock, TrendingUp, Award, Download, Search } from "lucide-react";

const History = () => {
  const [selectedDate, setSelectedDate] = useState("2025-01-09");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Enhanced history data with more details
  const historyData = {
    "2025-01-09": [
      { 
        id: 1,
        task: "Review project proposal", 
        description: "Reviewed Q4 project proposal and provided feedback",
        time: "2:30 PM", 
        priority: "High",
        category: "Work",
        duration: "45 min",
        completedAt: "2025-01-09T14:30:00"
      },
      { 
        id: 2,
        task: "Team meeting prep", 
        description: "Prepared agenda and materials for team meeting",
        time: "11:15 AM", 
        priority: "Normal",
        category: "Meeting",
        duration: "30 min",
        completedAt: "2025-01-09T11:15:00"
      },
      { 
        id: 3,
        task: "Email responses", 
        description: "Responded to client emails and internal communications",
        time: "9:45 AM", 
        priority: "Low",
        category: "Communication",
        duration: "25 min",
        completedAt: "2025-01-09T09:45:00"
      },
    ],
    "2025-01-08": [
      { 
        id: 4,
        task: "Code review session", 
        description: "Reviewed pull requests from development team",
        time: "4:45 PM", 
        priority: "High",
        category: "Development",
        duration: "60 min",
        completedAt: "2025-01-08T16:45:00"
      },
      { 
        id: 5,
        task: "Update documentation", 
        description: "Updated API documentation with new endpoints",
        time: "2:15 PM", 
        priority: "Normal",
        category: "Documentation",
        duration: "40 min",
        completedAt: "2025-01-08T14:15:00"
      },
    ],
    "2025-01-07": [
      { 
        id: 6,
        task: "Client presentation", 
        description: "Presented project progress to client stakeholders",
        time: "3:00 PM", 
        priority: "High",
        category: "Presentation",
        duration: "90 min",
        completedAt: "2025-01-07T15:00:00"
      },
    ]
  };

  // Get tasks for selected date
  const getTasksForDate = (date) => {
    return historyData[date] || [];
  };

  // Filter tasks based on search and filter
  const filteredTasks = getTasksForDate(selectedDate).filter(task => {
    const matchesSearch = task.task.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === "All" || task.priority === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  // Calculate stats
  const totalTasks = Object.values(historyData).flat().length;
  const todayTasks = getTasksForDate("2025-01-09").length;
  const totalDuration = Object.values(historyData).flat().reduce((acc, task) => {
    const duration = parseInt(task.duration.split(' ')[0]);
    return acc + duration;
  }, 0);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date("2025-01-09");
    const yesterday = new Date("2025-01-08");
    
    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Normal': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#eef5ff] py-10">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 mb-8">
        {/* <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] bg-clip-text text-transparent">
            Task History
          </h1>
          <p className="text-gray-600 mt-2">Track your productivity and completed tasks</p>
        </div> */}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="flex items-center justify-center mb-2">
              <Award className="text-[#6a5ae0] mr-2" size={24} />
              <div className="text-2xl font-extrabold text-slate-800">{totalTasks}</div>
            </div>
            <div className="text-sm text-gray-500">Total Completed</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="text-green-600 mr-2" size={24} />
              <div className="text-2xl font-extrabold text-green-600">{todayTasks}</div>
            </div>
            <div className="text-sm text-gray-500">Today's Tasks</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="text-orange-500 mr-2" size={24} />
              <div className="text-2xl font-extrabold text-orange-500">{totalDuration}</div>
            </div>
            <div className="text-sm text-gray-500">Minutes Worked</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl p-6 shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Date Picker */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Calendar size={16} />
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-[#6a5ae0] focus:outline-none transition-colors"
              />
            </div>

            {/* Priority Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Filter size={16} />
                Priority Filter
              </label>
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-[#6a5ae0] focus:outline-none transition-colors"
              >
                <option value="All">All Priorities</option>
                <option value="High">High Priority</option>
                <option value="Normal">Normal Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>

            {/* Search */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Search size={16} />
                Search Tasks
              </label>
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-[#6a5ae0] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button className="bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2">
              <Download size={16} />
              Export History
            </button>
          </div>
        </div>

        {/* History Content */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Clock size={20} />
              {formatDate(selectedDate)}
            </h2>
            <span className="text-sm text-gray-500">
              {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''} found
            </span>
          </div>

          {/* Task List */}
          <div className="space-y-4">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12">
                <span className="text-6xl mb-4 block">📅</span>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No tasks found</h3>
                <p className="text-gray-500">
                  {searchTerm ? "Try adjusting your search terms" : "No completed tasks for this date"}
                </p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <Check size={16} className="text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">{task.task}</h3>
                      </div>
                      
                      <p className="text-gray-600 mb-4 ml-11">{task.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-3 ml-11">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                          {task.priority} Priority
                        </span>
                        
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium border border-blue-200">
                          {task.category}
                        </span>
                        
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock size={12} />
                          {task.duration}
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-800">{task.time}</div>
                      <div className="text-xs text-gray-500 mt-1">Completed</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
