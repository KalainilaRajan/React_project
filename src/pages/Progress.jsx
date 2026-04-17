import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useSession } from '../context/SessionContext';
import { Award, Zap } from 'lucide-react';

const Progress = () => {
  const { myCourses } = useSession();

  const totalProgress = myCourses.length > 0 
    ? Math.round(myCourses.reduce((acc, curr) => acc + curr.progress, 0) / myCourses.length) 
    : 0;

  return (
    <div className="flex min-h-screen bg-[#f8f9fe]">
      <Sidebar />
      <div className="flex-1 ml-64 p-8">
        <Header />
        
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Learning Progress</h2>
          <p className="text-gray-500 mt-1">Track your course completion status</p>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-indigo-800 to-purple-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[150%] rounded-full bg-white/10 blur-[50px] pointer-events-none"></div>
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <p className="text-indigo-200 font-medium mb-1">Overall Completion</p>
                <h3 className="text-5xl font-extrabold">{totalProgress}%</h3>
              </div>
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <Zap size={32} className="text-yellow-400" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center justify-between shadow-sm">
             <div>
                <p className="text-gray-500 font-medium mb-1">Courses Enrolled</p>
                <h3 className="text-4xl font-extrabold text-gray-800">{myCourses.length}</h3>
              </div>
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center">
                <Award size={32} className="text-indigo-600" />
              </div>
          </div>
        </div>

        {/* Individual Course Progress */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Course Breakdown</h3>
          <div className="space-y-6">
            {myCourses.map(course => (
              <div key={course.id} className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <h4 className="font-bold text-gray-800">{course.title}</h4>
                    <span className="font-bold text-indigo-600">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${course.progress === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-purple-500 to-indigo-500'}`}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{course.progress === 100 ? 'Completed' : 'In Progress'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Progress;
