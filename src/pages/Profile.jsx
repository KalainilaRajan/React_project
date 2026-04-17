import React from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Edit3, Camera } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const Profile = () => {
  const { user } = useSession();

  return (
    <div className="flex h-screen bg-[#f3f4f6]">
      <Sidebar />
      <div className="flex-1 flex flex-col items-center overflow-y-auto w-full ml-64 p-8">
        <div className="w-full max-w-5xl">
          <Header />
          
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden mb-8">
            {/* Cover Photo area */}
            <div className="h-48 bg-gradient-to-r from-purple-500 to-indigo-600 relative">
              <button className="absolute bottom-4 right-4 bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-lg text-white font-medium text-sm flex items-center space-x-2 transition-colors">
                <Camera size={16} />
                <span>Change Cover</span>
              </button>
            </div>

            <div className="px-8 pb-8 relative">
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end -mt-16 sm:-mt-20 mb-6">
                <div className="flex items-end space-x-5">
                  <div className="relative">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
                      <img 
                        src={user?.avatar || "https://i.pravatar.cc/150?img=47"} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button className="absolute bottom-2 right-2 p-2 bg-purple-600 text-white rounded-full shadow-lg hover:bg-purple-700 transition-colors">
                      <Camera size={16} />
                    </button>
                  </div>
                  <div className="mb-2 sm:mb-4">
                    <h1 className="text-3xl font-bold text-gray-900">{user?.name || 'Claudia Alves'}</h1>
                    <p className="text-purple-600 font-medium text-lg">{user?.role === 'student' ? 'Computer Science Student' : 'Professor'}</p>
                  </div>
                </div>
                <div className="mt-4 sm:mt-0 flex space-x-3 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition-colors shadow-sm flex items-center justify-center space-x-2">
                    <Edit3 size={18} />
                    <span>Edit Profile</span>
                  </button>
                </div>
              </div>

              {/* Profile Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column - Intro */}
                <div className="md:col-span-1 space-y-6">
                  {/* About Me */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">About Me</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">
                      Passionate software engineering student with a focus on web development and artificial intelligence. Currently learning React, Node.js, and Python. Always looking for new challenges and eager to apply classroom knowledge to real-world projects.
                    </p>
                  </div>

                  {/* Contact Info */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Contact</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 text-sm">
                        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                          <Mail size={16} />
                        </div>
                        <span className="text-gray-700 truncate">{user?.name?.toLowerCase().replace(' ', '.') || 'claudia.alves'}@university.edu</span>
                      </div>
                      <div className="flex items-center space-x-3 text-sm">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                          <Phone size={16} />
                        </div>
                        <span className="text-gray-700">+1 (555) 123-4567</span>
                      </div>
                      <div className="flex items-center space-x-3 text-sm">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                          <MapPin size={16} />
                        </div>
                        <span className="text-gray-700">San Francisco, CA</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Details */}
                <div className="md:col-span-2 space-y-6">
                  {/* Academic Details */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Academic Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600 shrink-0 mt-1">
                          <GraduationCap size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Degree</p>
                          <p className="font-semibold text-gray-900">B.S. Computer Science</p>
                          <p className="text-sm text-gray-600">Expected Graduation: 2027</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0 mt-1">
                          <Briefcase size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Student ID</p>
                          <p className="font-semibold text-gray-900">STU-849201</p>
                          <p className="text-sm text-gray-600">Enrolled: Fall 2023</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills/Interests */}
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-bold text-gray-900">Skills & Interests</h3>
                      <button className="text-sm text-purple-600 font-medium hover:text-purple-700">Add Skill</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['JavaScript', 'React', 'Node.js', 'Python', 'Algorithms', 'UI/UX Design', 'Machine Learning'].map((skill, i) => (
                        <span key={i} className="px-3 py-1.5 bg-white border border-gray-200 text-gray-700 rounded-full text-sm font-medium shadow-sm hover:border-purple-300 hover:text-purple-600 transition-colors cursor-pointer">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Recent Activity Mini-feed */}
                   <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h3>
                    <div className="space-y-6">
                      {[
                        { title: 'Submitted Assignment: Advanced CSS Grid', time: '2 hours ago', type: 'assignment' },
                        { title: 'Joined group study: Algorithms 101', time: 'Yesterday', type: 'group' },
                        { title: 'Completed Course: Intro to React', time: '3 days ago', type: 'course' },
                      ].map((activity, i) => (
                        <div key={i} className="flex items-start space-x-4 relative">
                          {i !== 2 && <div className="absolute top-8 bottom-[-24px] left-2 w-[2px] bg-gray-200 z-0"></div>}
                          <div className={`w-4 h-4 rounded-full mt-1.5 shrink-0 z-10 border-2 border-white shadow-sm ${
                            activity.type === 'assignment' ? 'bg-blue-500' : 
                            activity.type === 'group' ? 'bg-purple-500' : 'bg-green-500'
                          }`}></div>
                          <div>
                            <p className="text-gray-800 font-medium">{activity.title}</p>
                            <span className="text-xs text-gray-500">{activity.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
