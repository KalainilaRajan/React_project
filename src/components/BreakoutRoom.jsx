import { useParams } from 'react-router-dom';
import VideoPanel from '../components/VideoPanel';
import ChatBox from '../components/ChatBox';
import { useState, useEffect } from 'react';

const BreakoutRoomPage = () => {
  const { roomId } = useParams();
  const [timeLeft, setTimeLeft] = useState(600); // 10 min in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="flex h-screen">
      <div className="flex-1 p-4">
        <div className="bg-black rounded-lg overflow-hidden h-3/4">
          <VideoPanel />
        </div>
        <div className="mt-2 flex justify-between">
          <span className="text-xl font-bold">Breakout Room {roomId}</span>
          <span className="text-red-600">Time left: {formatTime(timeLeft)}</span>
        </div>
      </div>
      <div className="w-80 p-4">
        <ChatBox />
      </div>
    </div>
  );
};

export default BreakoutRoomPage;