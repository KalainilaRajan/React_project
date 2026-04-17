import React from 'react';
import { Search, Bell } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const Header = () => {
  const { user } = useSession();
  
  return (
    <div className="flex justify-between items-start mb-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Welcome Back, {user ? user.name : 'Claudia'}!</h1>
        <p className="text-gray-500 mt-1">Explore your courses and keep progressing today</p>
      </div>
      
      <div className="flex items-center space-x-6">
        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-purple-400" />
          </div>
          <input
            type="text"
            className="block w-64 pl-10 pr-3 py-2.5 border border-purple-100 rounded-full leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm shadow-sm transition-all"
            placeholder="Course, Content, Schedule, etc"
          />
        </div>

        {/* Profile Avatars / Notification */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full border-2 border-white shadow-md overflow-hidden bg-gray-200">
             <img src="https://i.pravatar.cc/150?img=47" alt="User" className="w-full h-full object-cover" />
          </div>
          <button className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-md hover:bg-purple-700 transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
