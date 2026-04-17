import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { Calendar as CalendarIcon, Clock, Video } from 'lucide-react';

const Schedule = () => {
  const weeklySchedule = [
    { day: 'Monday', time: '10:00 AM - 11:30 AM', subject: 'Web Development Basics', type: 'Live Class' },
    { day: 'Tuesday', time: '02:00 PM - 03:30 PM', subject: 'UI/UX Design', type: 'Workshop' },
    { day: 'Wednesday', time: '11:00 AM - 12:30 PM', subject: 'Data Science Fundamentals', type: 'Live Class' }
  ];

  return (
    <div className="flex min-h-screen bg-[#f8f9fe]">
      <Sidebar />
      <div className="flex-1 ml-64 p-8">
        <Header />
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">My Schedule</h2>
          <p className="text-gray-500 mt-1">Your weekly classes and events</p>
        </div>
        
        <div className="space-y-4">
          {weeklySchedule.map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="bg-indigo-50 text-indigo-700 w-24 py-3 rounded-lg flex flex-col items-center justify-center">
                  <span className="text-xs font-bold uppercase">{item.day.slice(0, 3)}</span>
                  <CalendarIcon size={20} className="mt-1" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{item.subject}</h3>
                  <div className="flex items-center text-gray-500 text-sm mt-2 space-x-4">
                    <span className="flex items-center"><Clock size={16} className="mr-1" /> {item.time}</span>
                    <span className="flex items-center text-purple-600 bg-purple-50 px-2 py-0.5 rounded"><Video size={14} className="mr-1" /> {item.type}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
