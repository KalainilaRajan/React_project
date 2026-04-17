import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useSession } from '../context/SessionContext';
import { Calendar as CalendarIcon, Clock, ChevronDown, ChevronUp } from 'lucide-react';

const Exams = () => {
  const { exams, myCourses } = useSession();
  const [expandedExamId, setExpandedExamId] = useState(null);

  // Show exams related to registered courses
  const relevantExams = exams.filter(e => 
    myCourses.some(c => c.id === e.courseId)
  );

  return (
    <div className="flex min-h-screen bg-[#f8f9fe]">
      <Sidebar />
      <div className="flex-1 ml-64 p-8">
        <Header />
        
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Exams & Quizzes</h2>
          <p className="text-gray-500 mt-1">Your upcoming test schedules</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relevantExams.map(exam => (
            <div key={exam.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500 to-indigo-500"></div>
              <div className="pl-4">
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2.5 py-1 rounded-md mb-3 inline-block">
                  {exam.courseName}
                </span>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{exam.title}</h3>
                
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center text-gray-600">
                    <CalendarIcon size={18} className="mr-3 text-purple-400" />
                    <span className="font-medium text-sm">{exam.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock size={18} className="mr-3 text-purple-400" />
                    <span className="font-medium text-sm">{exam.time} • {exam.duration}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button 
                    onClick={() => setExpandedExamId(expandedExamId === exam.id ? null : exam.id)}
                    className="text-indigo-600 font-semibold text-sm hover:text-indigo-800 transition-colors flex items-center justify-between w-full"
                  >
                    <span>View Details</span>
                    {expandedExamId === exam.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  
                  {expandedExamId === exam.id && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg text-sm text-gray-700 animate-fade-in-down">
                      <p><strong>Instructions:</strong> Please ensure your webcam is enabled. The exam is proctored. No calculators allowed.</p>
                      <p className="mt-2"><strong>Total Marks:</strong> 100</p>
                      <p className="mt-2"><strong>Passing Marks:</strong> 40</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {relevantExams.length === 0 && (
            <div className="col-span-full text-center py-12 bg-white rounded-2xl border border-gray-100 border-dashed">
              <p className="text-gray-500 font-medium">No upcoming exams at the moment.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Exams;
