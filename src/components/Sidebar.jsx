import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ClipboardList, Calendar, Award, TrendingUp, User, Settings, LogOut, HelpCircle } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const Sidebar = () => {
  const { userRole, toggleRole } = useSession();
  const location = useLocation();

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <BookOpen size={20} />, label: 'My Courses', path: '/courses' },
    { icon: <ClipboardList size={20} />, label: 'Assignments', path: '/assignments' },
    { icon: <Calendar size={20} />, label: 'Schedule', path: '/schedule' },
    { icon: <Award size={20} />, label: 'Exams & Quizzes', path: '/exams' },
    { icon: <TrendingUp size={20} />, label: 'Progress', path: '/progress' },
  ];

  const bottomItems = [
    { icon: <User size={20} />, label: 'Profile', path: '/profile' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
    { icon: <LogOut size={20} />, label: 'Logout' },
  ];

  return (
    <div className="w-64 bg-[#1a1b26] text-gray-400 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Logo Area */}
      <div className="p-6 flex items-center space-x-3 text-white">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
          <BookOpen size={18} className="text-white" />
        </div>
        <span className="font-bold text-xl tracking-wide">Fauget</span>
      </div>

      {/* Main Menu */}
      <div className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item, idx) => {
          const isActive = location.pathname === item.path || (location.pathname === '/' && item.path === '/dashboard');
          return (
            <Link
              key={idx}
              to={item.path}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg' 
                  : 'hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Demo Role Toggle */}
      <div className="px-8 py-4">
        <button 
          onClick={toggleRole}
          className="text-xs w-full py-2 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/10 transition-colors"
        >
          View as: {userRole === 'student' ? 'Teacher' : 'Student'}
        </button>
      </div>

      {/* Bottom Menu */}
      <div className="px-4 py-4 space-y-1 mb-4">
        {bottomItems.map((item, idx) => {
          const isActive = location.pathname === item.path;
          const className = `w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            isActive
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
              : 'hover:bg-white/5 hover:text-white'
          }`;

          return item.path ? (
            <Link key={idx} to={item.path} className={className}>
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </Link>
          ) : (
            <button key={idx} className={className}>
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
        
        <div className="pt-4 mt-4 border-t border-white/10">
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-white/5 hover:text-white transition-all duration-200">
            <HelpCircle size={20} />
            <span className="font-medium">Help & Support</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
