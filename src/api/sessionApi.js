export const getSessions = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: [
          { id: 'session-1', topic: 'Web Development Basics', time: '10:00 AM' },
          { id: 'session-2', topic: 'React Context API & Hooks', time: '02:00 PM' },
        ]
      });
    }, 800);
  });
};

export const joinSession = async (payload) => {
  // payload: { sessionId, studentId }
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload.sessionId || !payload.studentId) {
        reject(new Error("Missing sessionId or studentId"));
        return;
      }
      resolve({
        success: true,
        message: `Successfully joined session ${payload.sessionId}`,
        webrtcToken: 'mock_token_abc123'
      });
    }, 800);
  });
};
