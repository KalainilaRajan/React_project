import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { MoreVertical, Book, CheckCircle, Award, Video, Loader2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useSession } from '../context/SessionContext';
import { getSessions, joinSession as apiJoinSession } from '../api/sessionApi';

const Dashboard = () => {
  const { userRole, setSession } = useSession();
  const navigate = useNavigate();
  
  const [liveSessions, setLiveSessions] = useState([]);
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [joiningSessionId, setJoiningSessionId] = useState(null);

  useEffect(() => {
    // Fetch sessions mock API
    const fetchLiveSessions = async () => {
      try {
        const response = await getSessions();
        if (response.success) setLiveSessions(response.data);
      } catch (error) {
        console.error("Error fetching sessions", error);
      } finally {
        setLoadingSessions(false);
      }
    };
    fetchLiveSessions();
  }, []);

  const handleJoinSession = async (sessionId) => {
    setJoiningSessionId(sessionId);
    try {
      const resp = await apiJoinSession({ sessionId, studentId: 'stu-123' });
      if (resp.success) {
        // successfully joined api, now navigate to room
        navigate(`/classroom/${sessionId}`);
      }
    } catch (error) {
      console.error(error);
      alert('Failed to join session');
    } finally {
      setJoiningSessionId(null);
    }
  };

  const chartData = [
    { name: 'Business & Marketing', value: 50, color: '#6366f1' },
    { name: 'Data Science', value: 40, color: '#8b5cf6' },
    { name: 'Others', value: 10, color: '#e2e8f0' },
  ];

  const StatCard = ({ icon: Icon, value, label, subtitle, colorClass, link }) => (
    <Link to={link || '#'} className={`rounded-2xl p-6 shadow-sm flex items-center justify-between transition-transform hover:-translate-y-1 ${colorClass}`}>
      <div>
        <div className="flex items-end space-x-2">
          <h3 className="text-3xl font-bold">{value}</h3>
          <span className="mb-1 text-sm font-medium opacity-80">{subtitle}</span>
        </div>
        <p className="mt-1 font-medium">{label}</p>
      </div>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-white/20`}>
        <Icon size={24} />
      </div>
    </Link>
  );

  return (
    <div className="flex min-h-screen bg-[#f8f9fe]">
      <Sidebar />
      
      <div className="flex-1 ml-64 p-8">
        <Header />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="xl:col-span-2 space-y-8">
            {/* Live Sessions from API */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
               <div className="flex justify-between items-center mb-6">
                 <div>
                   <h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                     <Video size={20} className="text-red-500" />
                     <span>Live Class Sessions</span>
                   </h2>
                   <p className="text-sm text-gray-500">Fetched via GET /sessions API</p>
                 </div>
               </div>
               
               {loadingSessions ? (
                 <div className="flex items-center justify-center h-24">
                   <Loader2 className="animate-spin text-purple-600" size={32} />
                 </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {liveSessions.map((session) => (
                      <div key={session.id} className="flex flex-col border border-indigo-100 bg-indigo-50/30 rounded-2xl p-4 transition-shadow hover:shadow-md">
                         <div className="flex justify-between items-start mb-2">
                            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md animate-pulse">LIVE NOW</span>
                            <span className="text-xs font-semibold text-gray-500">{session.time}</span>
                         </div>
                         <h3 className="font-bold text-gray-800 mb-4">{session.topic}</h3>
                         <button 
                           onClick={() => handleJoinSession(session.id)}
                           disabled={joiningSessionId === session.id}
                           className="mt-auto block w-full text-center bg-gradient-to-r from-red-500 to-pink-600 text-white font-medium py-2.5 rounded-xl hover:shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-70"
                         >
                           {joiningSessionId === session.id ? (
                             <Loader2 size={18} className="animate-spin" />
                           ) : (
                             <span>Join Session</span>
                           )}
                         </button>
                      </div>
                   ))}
                   {liveSessions.length === 0 && <p className="text-gray-500">No live sessions right now.</p>}
                 </div>
               )}
            </div>

            {/* Learning Progress Cards */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Your Learning Progress</h2>
                  <p className="text-sm text-gray-500">Track All Ongoing and Completed Courses</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={20}/></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Course 1 */}
                <div className="flex flex-col border border-gray-100 rounded-2xl p-4 transition-shadow hover:shadow-md">
                   <div className="h-32 rounded-xl bg-gray-200 mb-4 overflow-hidden relative">
                     <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Course" />
                     <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-lg shadow-sm">Web Dev</div>
                   </div>
                   <h3 className="font-bold text-gray-800 mb-2 leading-tight">Complete Guide Web<br/>Development Basics</h3>
                   <p className="text-xs text-gray-500 mb-4 line-clamp-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.</p>
                   <Link to="/classroom/demo-session" className="mt-auto block w-full text-center bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium py-2.5 rounded-xl hover:shadow-lg transition-all">
                     Continue Class
                   </Link>
                </div>

                {/* Course 2 */}
                <div className="flex flex-col border border-gray-100 rounded-2xl p-4 transition-shadow hover:shadow-md">
                   <div className="h-32 rounded-xl bg-gray-200 mb-4 overflow-hidden relative">
                     <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Course" />
                     <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-lg shadow-sm">Design</div>
                   </div>
                   <h3 className="font-bold text-gray-800 mb-2 leading-tight">Fundamentals UI/UX<br/>Design for Beginners</h3>
                   <p className="text-xs text-gray-500 mb-4 line-clamp-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.</p>
                   <button className="mt-auto w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium py-2.5 rounded-xl hover:shadow-lg transition-all">
                     Continue
                   </button>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard 
                icon={Book} value="20" label="Total Courses" subtitle="Active Courses"
                colorClass="bg-gradient-to-br from-indigo-800 to-purple-900 text-white"
              />
              <StatCard 
                icon={CheckCircle} value="10" label="Completed" subtitle="Courses Finished"
                colorClass="bg-white border text-gray-800 border-gray-100 hover:border-purple-200"
              />
              <StatCard 
                icon={Award} value="5" label="Certificates" subtitle="Certificates Collected"
                colorClass="bg-white border text-gray-800 border-gray-100 hover:border-purple-200"
              />
            </div>
            
            {userRole === 'teacher' && (
              <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-indigo-900 mb-2">Teacher Controls Active</h3>
                <p className="text-sm text-indigo-700 mb-4">You are viewing the dashboard as a teacher. You can manage live classrooms and attendance logs.</p>
                <Link to="/teacher" className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
                  Go to Teacher Admin Panel
                </Link>
              </div>
            )}
          </div>

          {/* Right Sidebar Area (Chart) */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Course Category</h2>
                  <p className="text-sm text-gray-500">Learning Preferences</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={20}/></button>
              </div>

              <div className="h-64 relative mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Center text for donut chart */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-extrabold text-gray-800">20</span>
                  <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full mt-1">Enrolled</span>
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  <span># Subjects</span>
                  <span>Percentage</span>
                </div>
                {chartData.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full`} style={{backgroundColor: item.color}}></div>
                      <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{item.value}%</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500 leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.
              </p>

              <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium py-3 rounded-xl hover:shadow-lg transition-all">
                See Details
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;