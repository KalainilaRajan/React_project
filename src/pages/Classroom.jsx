// pages/Classroom.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import VideoPanel from '../components/VideoPanel';
import ChatBox from '../components/ChatBox';
import ParticipantList from '../components/ParticipantList';

const Classroom = () => {
  const { sessionId } = useParams();

  return (
    <div className="flex h-screen bg-[#111827] text-white overflow-hidden p-4 gap-4">
      {/* Main Column */}
      <div className="flex-1 flex flex-col h-full bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl relative">
        {/* Top Header Controls */}
        <div className="absolute top-6 left-6 z-30 flex items-center space-x-4">
          <Link to="/" className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <div>
            <span className="bg-red-500 text-xs font-bold px-2 py-0.5 rounded-md animate-pulse">LIVE</span>
            <h1 className="text-lg font-bold ml-2 inline-block">Session: Web Development Basics</h1>
          </div>
        </div>
        
        {/* Video WebRTC Render */}
        <div className="flex-1 w-full h-full p-2">
           <VideoPanel />
        </div>
      </div>

      {/* Sidebar Right */}
      <div className="w-80 lg:w-96 flex flex-col gap-4 h-full">
        {/* Participants Panel */}
        <div className="h-1/3 min-h-[250px] shadow-xl">
           <ParticipantList />
        </div>
        
        {/* Chat Sentiment Panel */}
        <div className="flex-1 h-2/3 shadow-xl">
           <ChatBox />
        </div>
      </div>
    </div>
  );
};

export default Classroom;