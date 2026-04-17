import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSession } from '../context/SessionContext';
import { Users, ClipboardList, LogOut, LayoutDashboard } from 'lucide-react';

const TeacherDashboard = () => {
  const { toggleRole, attendanceLogs } = useSession();
  const [breakoutName, setBreakoutName] = useState('');
  const [breakoutRoomsList, setBreakoutRoomsList] = useState([]);

  const handleCreateBreakout = () => {
    if (!breakoutName.trim()) return;
    setBreakoutRoomsList([...breakoutRoomsList, { id: Date.now(), name: breakoutName }]);
    setBreakoutName('');
  };

  return (
    <div className="flex h-screen bg-indigo-50">
      {/* Teacher Sidebar */}
      <div className="w-64 bg-indigo-900 text-indigo-100 flex flex-col shadow-xl z-10">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <LayoutDashboard size={24} />
            <span>Admin</span>
          </h2>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
           <button className="w-full text-left px-4 py-3 bg-white/10 text-white rounded-xl font-medium">Session Manager</button>
           <button className="w-full text-left px-4 py-3 hover:bg-white/5 rounded-xl transition-colors">Course Analytics</button>
           <button className="w-full text-left px-4 py-3 hover:bg-white/5 rounded-xl transition-colors">Grading</button>
        </nav>
        <div className="p-6">
           <button 
             onClick={toggleRole}
             className="w-full py-3 bg-red-500/20 text-red-200 hover:bg-red-500/30 rounded-xl transition-colors flex items-center justify-center space-x-2"
           >
             <LogOut size={18} />
             <span>Exit Admin Mode</span>
           </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-indigo-900">Session Manager</h1>
            <p className="text-indigo-600">Web Development Basics</p>
          </div>
          <Link to="/classroom/demo" className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition-all">
            Enter Live Classroom
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Attendance Log Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-6 flex flex-col">
            <div className="flex items-center space-x-3 mb-6">
               <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                 <ClipboardList size={20} />
               </div>
               <h2 className="text-xl font-bold text-gray-800">Auto Attendance Logs</h2>
            </div>
            
            <div className="flex-1 bg-gray-50 rounded-xl p-4 overflow-y-auto">
              {attendanceLogs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <ClipboardList size={40} className="mb-2 opacity-50" />
                  <p>No attendance recorded yet. Students haven't scanned their faces.</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {attendanceLogs.map((log, idx) => (
                    <li key={idx} className="bg-white p-3 rounded-lg border border-gray-200 flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-800">{log.student}</p>
                        <p className="text-xs text-gray-500">{log.time}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">Detected</span>
                        <span className="text-xs text-gray-400">{log.confidence}% Match</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Breakout Rooms UI */}
          <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-6 flex flex-col">
            <div className="flex items-center space-x-3 mb-6">
               <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                 <Users size={20} />
               </div>
               <h2 className="text-xl font-bold text-gray-800">Breakout Rooms</h2>
            </div>

            <div className="flex space-x-2 mb-6">
              <input 
                type="text" 
                value={breakoutName}
                onChange={(e) => setBreakoutName(e.target.value)}
                placeholder="Room Name (e.g., Group Alpha)"
                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button 
                onClick={handleCreateBreakout}
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 transition"
              >
                Create
              </button>
            </div>

            <div className="flex-1 space-y-4">
              {breakoutRoomsList.length === 0 ? (
                 <p className="text-sm text-gray-500 text-center py-6">No breakout rooms active.</p>
              ) : (
                breakoutRoomsList.map(room => (
                  <div key={room.id} className="border border-indigo-100 rounded-xl p-4 bg-indigo-50/30">
                     <div className="flex justify-between flex-wrap items-center">
                       <h3 className="font-bold text-gray-800">{room.name}</h3>
                       <button className="text-xs font-medium text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full hover:bg-indigo-200 transition">
                         Join Room
                       </button>
                     </div>
                     <p className="text-xs text-gray-500 mt-2">0 Students assigned</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;