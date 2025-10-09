import React, { useState } from "react";

const Profile = () => {
  const [dailyReminders, setDailyReminders] = useState(true);
  const [streakNotifications, setStreakNotifications] = useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center py-10 bg-gradient-to-br from-[#f4f3ff] to-[#ebf2fe] px-4">
      {/* Profile Avatar and Name */}
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-semibold shadow-lg">
          JD
        </div>
        <h2 className="text-xl font-bold text-gray-800 mt-4">John Doe</h2>
        <p className="text-gray-500">Productivity Champion</p>
      </div>

      {/* Streak Section */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-2xl mt-8 w-full max-w-md p-6 text-center shadow-md">
        <div className="text-4xl mb-1">🔥 7</div>
        <h3 className="font-semibold text-lg">Day Streak</h3>
        <p className="text-sm text-purple-100 mt-1">
          You’re on fire! Keep the momentum going!
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 gap-4 mt-6 w-full max-w-md">
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <h3 className="text-indigo-500 text-xl font-semibold">247</h3>
          <p className="text-sm text-gray-500">Tasks Done</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <h3 className="text-green-500 text-xl font-semibold">85%</h3>
          <p className="text-sm text-gray-500">Success Rate</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <h3 className="text-blue-500 text-xl font-semibold">12</h3>
          <p className="text-sm text-gray-500">Best Streak</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <h3 className="text-orange-500 text-xl font-semibold">42</h3>
          <p className="text-sm text-gray-500">This Month</p>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="bg-white rounded-xl shadow-sm mt-8 w-full max-w-md p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Preferences</h3>
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">Daily reminders</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={dailyReminders}
              onChange={() => setDailyReminders(!dailyReminders)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-indigo-500 transition"></div>
            <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
          </label>
        </div>

        <div className="flex items-center justify-between py-2">
          <span className="text-gray-600">Streak notifications</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={streakNotifications}
              onChange={() => setStreakNotifications(!streakNotifications)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-indigo-500 transition"></div>
            <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Profile;
