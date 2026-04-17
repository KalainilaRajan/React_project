import React, { useRef, useState, useCallback, useEffect } from 'react';
import Webcam from 'react-webcam';
import { MonitorUp, UserCheck, Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const VideoPanel = () => {
  const { userRole, markAttendance } = useSession();
  const webcamRef = useRef(null);
  
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isScanningActive, setIsScanningActive] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  // Mock Attendance scanning logic
  const handleFaceScan = useCallback(() => {
    setIsScanningActive(true);
    setScanResult(null);

    // Simulate ML processing time
    setTimeout(() => {
      setIsScanningActive(false);
      setScanResult('Success: Face Detected (95% Match)');
      markAttendance(); // Mark globally
      
      // Clear success msg
      setTimeout(() => setScanResult(null), 3000);
    }, 2500);
  }, [markAttendance]);

  // Initial scan trigger like in requirements (auto attendance)
  useEffect(() => {
    const timer = setTimeout(() => {
       if(userRole === 'student') {
         handleFaceScan();
       }
    }, 3000);
    return () => clearTimeout(timer);
  }, [handleFaceScan, userRole]);


  return (
    <div className="relative w-full h-full flex flex-col bg-gray-900 rounded-2xl overflow-hidden group">
      
      {/* Video Area */}
      <div className="flex-1 relative">
        {isScreenSharing ? (
          <div className="absolute inset-0 bg-blue-900/40 flex flex-col items-center justify-center">
            <MonitorUp size={64} className="text-blue-300 mb-4 animate-pulse" />
            <span className="text-blue-100 font-medium text-lg">You are sharing your screen</span>
          </div>
        ) : (
          <>
             {!isVideoOff ? (
               <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                className="w-full h-full object-cover"
              />
             ) : (
               <div className="w-full h-full flex items-center justify-center bg-gray-800">
                  <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                    C
                  </div>
               </div>
             )}
          </>
        )}

        {/* Face Detection Overlay UI (Scanning Mode) */}
        {isScanningActive && (
          <div className="absolute inset-0 bg-indigo-900/60 flex items-center justify-center backdrop-blur-sm z-10">
             <div className="text-center">
               <div className="relative w-48 h-48 mx-auto mb-4 border-2 border-indigo-400 border-dashed rounded-full animate-spin-slow">
                 <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-pulse"></div>
               </div>
               <p className="text-indigo-100 font-medium text-lg">Scanning Face for Attendance...</p>
             </div>
          </div>
        )}

        {/* Success Overlay */}
        {scanResult && (
           <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500/90 text-white px-6 py-2 rounded-full font-medium shadow-lg backdrop-blur-md z-20 flex items-center space-x-2 animate-fade-in-down">
             <UserCheck size={18} />
             <span>{scanResult}</span>
           </div>
        )}

        {/* Name Tag */}
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-sm font-medium z-10 flex items-center space-x-2">
            <span>Claudia (You)</span>
            <span className="bg-purple-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">{userRole}</span>
        </div>
      </div>

      {/* Control Bar (Hover reveal on large screens, always on mobile) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-900/80 backdrop-blur-xl border border-gray-700 p-2 rounded-2xl flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`p-3 rounded-xl transition-colors ${isMuted ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
        </button>

        <button 
          onClick={() => setIsVideoOff(!isVideoOff)}
          className={`p-3 rounded-xl transition-colors ${isVideoOff ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          {isVideoOff ? <VideoOff size={20} /> : <Video size={20} />}
        </button>

        <div className="w-px h-8 bg-gray-700 mx-2"></div>

        <button 
          onClick={() => setIsScreenSharing(!isScreenSharing)}
          className={`px-4 py-3 rounded-xl transition-colors font-medium flex items-center space-x-2 ${isScreenSharing ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <MonitorUp size={20} />
          <span>{isScreenSharing ? 'Stop Sharing' : 'Share Screen'}</span>
        </button>

        {userRole === 'teacher' && (
          <button 
            onClick={handleFaceScan}
            className="px-4 py-3 rounded-xl transition-colors font-medium flex items-center space-x-2 bg-indigo-600/80 hover:bg-indigo-600 text-white ml-2"
          >
            <UserCheck size={20} />
            <span>Force Scan</span>
          </button>
        )}
      </div>

    </div>
  );
};

export default VideoPanel;
