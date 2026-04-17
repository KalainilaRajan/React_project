import React from 'react';
import { User, Video, VideoOff, Users } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const ParticipantList = () => {
  const { participants, userRole } = useSession();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <h3 className="font-bold text-gray-800 flex items-center space-x-2">
          <Users size={18} className="text-purple-600" />
          <span>Participants ({participants.length})</span>
        </h3>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-2">
        {participants.map((p) => (
          <div key={p.id} className="flex items-center justify-between p-3 hover:bg-purple-50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-purple-100">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-purple-700 font-bold shadow-sm">
                  {p.name.charAt(0)}
                </div>
                {p.role === 'teacher' && (
                   <span className="absolute -bottom-1 -right-1 bg-yellow-400 text-yellow-900 border-2 border-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold" title="Teacher">T</span>
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{p.name}</p>
                <p className="text-xs text-gray-500 capitalize">{p.role}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-gray-400">
               {p.hasVideo ? <Video size={16} className="text-indigo-500" /> : <VideoOff size={16} />}
            </div>
          </div>
        ))}
      </div>

      {/* Teacher Controls (Breakout Rooms Trigger) */}
      {userRole === 'teacher' && (
         <div className="p-4 border-t border-gray-100 bg-indigo-50/50">
           <button className="w-full bg-white border border-indigo-200 text-indigo-700 font-medium py-2.5 rounded-xl text-sm hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
             Assign to Breakout Rooms
           </button>
         </div>
      )}
    </div>
  );
};

export default ParticipantList;