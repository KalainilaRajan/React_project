import React, { createContext, useState, useContext } from 'react';

const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  // User Mode: 'student' or 'teacher'
  const [userRole, setUserRole] = useState('student');
  const [sessionId, setSessionId] = useState(null);
  const [participants, setParticipants] = useState([
    { id: '1', name: 'Claudia (You)', role: userRole, hasVideo: true },
    { id: '2', name: 'Prof. Anderson', role: 'teacher', hasVideo: true },
    { id: '3', name: 'John Doe', role: 'student', hasVideo: false },
    { id: '4', name: 'Emma Smith', role: 'student', hasVideo: true },
  ]);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'Prof. Anderson', text: 'Welcome everyone! Today we will cover Web Development Basics.', time: '10:00 AM', type: 'text', sentiment: 'neutral' }
  ]);
  const [breakoutRooms, setBreakoutRooms] = useState([]);
  const [screenSharing, setScreenSharing] = useState(false);
  const [attendanceLogs, setAttendanceLogs] = useState([]);

  const [user, setUser] = useState(null);

  // New mockup data for the dashboard modules
  const [myCourses, setMyCourses] = useState([
    { id: 'c1', title: 'Web Development Basics', instructor: 'Prof. Anderson', progress: 75, thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400', category: 'Web Dev' },
    { id: 'c2', title: 'UI/UX Design for Beginners', instructor: 'Sarah Jenkins', progress: 30, thumbnail: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80&w=400', category: 'Design' },
    { id: 'c3', title: 'Data Science Fundamentals', instructor: 'Dr. Smith', progress: 10, thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400', category: 'Data Science' }
  ]);

  const [assignments, setAssignments] = useState([
    { id: 'a1', courseId: 'c1', courseName: 'Web Development Basics', title: 'Build a Portfolio Website', dueDate: 'Oct 15, 2026', status: 'pending' },
    { id: 'a2', courseId: 'c2', courseName: 'UI/UX Design for Beginners', title: 'Wireframe a Landing Page', dueDate: 'Oct 18, 2026', status: 'submitted' },
    { id: 'a3', courseId: 'c1', courseName: 'Web Development Basics', title: 'React Hooks Exercise', dueDate: 'Oct 20, 2026', status: 'pending' }
  ]);

  const [exams, setExams] = useState([
    { id: 'e1', courseId: 'c1', courseName: 'Web Development Basics', title: 'Midterm Evaluation', date: 'Oct 25, 2026', time: '10:00 AM', duration: '90 mins', status: 'upcoming' },
    { id: 'e2', courseId: 'c3', courseName: 'Data Science Fundamentals', title: 'Python Basics Quiz', date: 'Oct 28, 2026', time: '2:00 PM', duration: '45 mins', status: 'upcoming' }
  ]);

  const toggleRole = () => setUserRole(prev => prev === 'student' ? 'teacher' : 'student');

  const joinSession = (id) => setSessionId(id);

  const setSession = (userData) => {
    setUser(userData);
    if (userData && userData.role) {
      setUserRole(userData.role);
    }
  };

  const sendMessage = (text, sentiment = 'neutral') => {
    const newMessage = {
      id: Date.now(),
      sender: user ? user.name : 'Claudia (You)',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text',
      sentiment
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const addSystemMessage = (text) => {
    setChatMessages(prev => [...prev, { id: Date.now(), text, type: 'system' }]);
  };

  const markAttendance = () => {
    const log = { student: user ? user.name : 'Claudia', time: new Date().toLocaleTimeString(), confidence: 95 };
    setAttendanceLogs(prev => [...prev, log]);
    addSystemMessage('Attendance registered automatically via Face Detection.');
  };

  return (
    <SessionContext.Provider value={{
      userRole, toggleRole,
      user, setSession,
      myCourses, setMyCourses,
      assignments, setAssignments,
      exams, setExams,
      sessionId, joinSession,
      participants, setParticipants,
      chatMessages, sendMessage, addSystemMessage,
      breakoutRooms, setBreakoutRooms,
      screenSharing, setScreenSharing,
      attendanceLogs, markAttendance
    }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => useContext(SessionContext);