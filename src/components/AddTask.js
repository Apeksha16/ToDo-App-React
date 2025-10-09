import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  Calendar,
  Flag,
  FileText,
  Plus,
  Sparkles,
  CheckCircle,
} from "lucide-react";

const AddTask = () => {
  const navigate = useNavigate();
  const [taskName, setTaskName] = useState("");
  const [details, setDetails] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("Work");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleClose = () => {
    navigate("/dashboard");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!taskName.trim()) {
      newErrors.taskName = "Task name is required";
    }

    if (!dueDate) {
      newErrors.dueDate = "Due date is required";
    } else {
      const selectedDate = new Date(dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.dueDate = "Due date cannot be in the past";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newTask = {
        id: Date.now(),
        taskName: taskName.trim(),
        details: details.trim(),
        priority,
        dueDate,
        category,
        createdAt: new Date().toISOString(),
        done: false,
      };

      // Here you would typically save to your backend or state management
      console.log("New task created:", newTask);

      // Show success and navigate back
      navigate("/dashboard");
    } catch (error) {
      console.error("Error creating task:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800 border-red-200";
      case "Normal":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Low":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-[#eef5ff] py-10">
      {/* Background overlay for modal effect */}
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"></div>

      <div className="relative z-50 max-w-2xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] rounded-full flex items-center justify-center">
              <Plus size={24} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] bg-clip-text text-transparent">
              Create New Task
            </h1>
          </div>
          <p className="text-gray-600">
            Add a new task to boost your productivity
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 relative">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            title="Close and return to dashboard"
          >
            <X size={20} className="text-gray-600" />
          </button>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Task Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <FileText size={16} />
                Task Name *
              </label>
              <input
                type="text"
                placeholder="What needs to be done?"
                className={`w-full border-2 rounded-xl px-4 py-4 text-lg focus:outline-none transition-all duration-200 ${
                  errors.taskName
                    ? "border-red-300 focus:border-red-500 bg-red-50"
                    : "border-gray-200 focus:border-[#6a5ae0] bg-gray-50 focus:bg-white"
                }`}
                value={taskName}
                onChange={(e) => {
                  setTaskName(e.target.value);
                  if (errors.taskName)
                    setErrors((prev) => ({ ...prev, taskName: null }));
                }}
              />
              {errors.taskName && (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <span>⚠️</span> {errors.taskName}
                </p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <FileText size={16} />
                Description (Optional)
              </label>
              <textarea
                placeholder="Add more details about this task..."
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-4 h-32 focus:border-[#6a5ae0] focus:outline-none transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>

            {/* Priority and Category Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Priority */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Flag size={16} />
                  Priority Level
                </label>
                <select
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-4 focus:border-[#6a5ae0] focus:outline-none transition-all duration-200 bg-gray-50 focus:bg-white"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="Low">Low Priority</option>
                  <option value="Normal">Normal Priority</option>
                  <option value="High">High Priority</option>
                </select>
                <div
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                    priority
                  )}`}
                >
                  {priority} Priority
                </div>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Sparkles size={16} />
                  Category
                </label>
                <select
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-4 focus:border-[#6a5ae0] focus:outline-none transition-all duration-200 bg-gray-50 focus:bg-white"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Meeting">Meeting</option>
                  <option value="Development">Development</option>
                  <option value="Communication">Communication</option>
                  <option value="Documentation">Documentation</option>
                </select>
              </div>
            </div>

            {/* Due Date */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Calendar size={16} />
                Due Date *
              </label>
              <input
                type="date"
                className={`w-full border-2 rounded-xl px-4 py-4 focus:outline-none transition-all duration-200 ${
                  errors.dueDate
                    ? "border-red-300 focus:border-red-500 bg-red-50"
                    : "border-gray-200 focus:border-[#6a5ae0] bg-gray-50 focus:bg-white"
                }`}
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (errors.dueDate)
                    setErrors((prev) => ({ ...prev, dueDate: null }));
                }}
                min={new Date().toISOString().split("T")[0]}
              />
              {errors.dueDate && (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <span>⚠️</span> {errors.dueDate}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <X size={18} />
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-[#6a5ae0] to-[#8a6cff] text-white font-semibold rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} />
                    Create Task
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Tips Card */}
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
            <Sparkles size={16} />
            Pro Tips
          </h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Use clear, actionable task names for better productivity</li>
            <li>• Set realistic due dates to avoid overwhelming yourself</li>
            <li>• Add detailed descriptions to remember context later</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
