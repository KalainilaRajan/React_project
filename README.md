# Virtual Classroom Dashboard – ReactJS Project

## Project Description
A comprehensive Virtual Classroom Dashboard designed for online classes, featuring real-time WebRTC video integration and an interactive chat system.

## Syllabus Mapping
1. **React Router**: Implemented in `App.jsx` to navigate between Dashboard, Classroom, and other sub-pages.
2. **WebRTC/Video Integration**: Integrated in `VideoPanel.jsx` using `react-webcam` and mocked media streams to simulate true WebRTC interactive sessions, screen sharing, and user visibility.
3. **Context API**: Defined in `SessionContext.jsx` to manage global states such as user roles, participants, live chat sentiment messages, and attendance logs.

## Folder Structure
- **components/**
  - `VideoPanel.jsx` (Handles Webcam/WebRTC and Attendance scanning)
  - `ChatBox.jsx` (Handles Sentiment AI Chatting)
  - `ParticipantList.jsx` (Renders connected users)
- **pages/**
  - `Classroom.jsx` (The main container for the Virtual Class)
  - `Dashboard.jsx` (Overview of sessions, courses, and progress)

## Component Structure
The hierarchy follows the virtual classroom concept:
- `Classroom`
  - `VideoPanel`
  - `ChatBox`
  - `ParticipantList`

## API Suggestions Implemented
Mock APIs have been configured inside `src/api/sessionApi.js`:
- `GET /sessions`: Retrieves available live sessions.
- `POST /join-session`: Payload containing sessionId to simulate connecting to the WebRTC room.

## Expected Output
Students can click to launch an interactive virtual classroom session, which renders the real-time webcam feed, interactive participant roster, and chat interface successfully.

## Bonus Features
- **Screen Sharing**: Video interactions include a Screen Sharing state toggle directly embedded in the `VideoPanel` controls.
- **Attendance Tracking**: Includes an automatic "Face Detection" mock implementation in `VideoPanel.jsx` that scans the webcam feed and automatically logs attendance into the global system state.
