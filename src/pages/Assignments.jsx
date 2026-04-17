import React, { useState, useRef } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useSession } from '../context/SessionContext';
import { UploadCloud, CheckCircle, Loader2 } from 'lucide-react';

const Assignments = () => {
  const { assignments, setAssignments, myCourses } = useSession();
  const [filter, setFilter] = useState('all');
  const [uploadingId, setUploadingId] = useState(null);
  const fileInputRefs = useRef({});

  // Use only assignments for courses the student is enrolled in
  const relevantAssignments = assignments.filter(a => 
    myCourses.some(c => c.id === a.courseId)
  );

  const filteredAssignments = filter === 'all' 
    ? relevantAssignments 
    : relevantAssignments.filter(a => a.status === filter);

  return (
    <div className="flex min-h-screen bg-[#f8f9fe]">
      <Sidebar />
      <div className="flex-1 ml-64 p-8">
        <Header />
        
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Assignments</h2>
            <p className="text-gray-500 mt-1">Manage your course tasks and homework</p>
          </div>
          <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-100">
            <button 
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === 'all' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('pending')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === 'pending' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Pending
            </button>
            <button 
              onClick={() => setFilter('submitted')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === 'submitted' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Submitted
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredAssignments.map(assignment => (
            <div key={assignment.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex-1">
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md mb-2 inline-block">
                  {assignment.courseName}
                </span>
                <h3 className="text-lg font-bold text-gray-800">{assignment.title}</h3>
                <p className="text-sm text-gray-500 mt-1">Due: <span className="font-semibold text-gray-700">{assignment.dueDate}</span></p>
              </div>
              
              <div>
                {assignment.status === 'submitted' ? (
                  <div className="flex items-center text-green-600 font-medium px-4 py-2 bg-green-50 rounded-lg">
                    <CheckCircle size={18} className="mr-2" />
                    Submitted
                  </div>
                ) : (
                  <div>
                    <input 
                      type="file" 
                      className="hidden" 
                      ref={el => fileInputRefs.current[assignment.id] = el}
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setUploadingId(assignment.id);
                          // mock upload delay
                          setTimeout(() => {
                            setAssignments(prev => prev.map(a => a.id === assignment.id ? { ...a, status: 'submitted' } : a));
                            setUploadingId(null);
                          }, 1500);
                        }
                      }}
                    />
                    <button 
                      onClick={() => fileInputRefs.current[assignment.id]?.click()}
                      disabled={uploadingId === assignment.id}
                      className="flex items-center text-white bg-gradient-to-r from-purple-600 to-indigo-600 font-medium px-5 py-2.5 rounded-lg hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
                    >
                      {uploadingId === assignment.id ? (
                        <>
                          <Loader2 size={18} className="mr-2 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <UploadCloud size={18} className="mr-2" />
                          Submit Task
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {filteredAssignments.length === 0 && (
             <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 border-dashed">
               <p className="text-gray-500 font-medium">No assignments found for this filter.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Assignments;
