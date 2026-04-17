import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useSession } from '../context/SessionContext';
import { BookOpen } from 'lucide-react';

const MyCourses = () => {
  const { myCourses } = useSession();

  return (
    <div className="flex min-h-screen bg-[#f8f9fe]">
      <Sidebar />
      <div className="flex-1 ml-64 p-8">
        <Header />
        
        <div className="mb-8 block">
          <h2 className="text-2xl font-bold text-gray-800">My Courses</h2>
          <p className="text-gray-500 mt-1">Pick up where you left off</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myCourses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
              <div className="h-40 bg-gray-200 relative">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm text-gray-700">
                  {course.category}
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-lg text-gray-800 mb-1 leading-tight">{course.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{course.instructor}</p>
                
                <div className="mt-auto">
                  <div className="flex justify-between text-xs font-semibold text-gray-500 mb-2">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <button className="w-full bg-indigo-50 text-indigo-700 font-semibold py-2.5 rounded-xl hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2">
                    <BookOpen size={18} />
                    Continue Learning
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyCourses;
