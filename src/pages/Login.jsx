import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, User, Lock, Mail, ChevronRight, Sparkles } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const LoginPage = () => {
  const [role, setRole] = useState('student'); // 'student' or 'teacher'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { setSession } = useSession();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Mock login functionality
    if (email && password) {
      // In a real app we'd get this from API
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split('@')[0],
        role: role,
        email: email
      };
      
      setSession(user);
      
      // Redirect based on role
      if (role === 'teacher') {
        navigate('/teacher');
      } else {
        navigate('/dashboard'); // Changed from / to /dashboard to be explicit
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row relative overflow-hidden text-slate-100">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] rounded-full bg-purple-600/10 blur-[80px]"></div>
      </div>

      {/* Left Side - Branding & Info (Hidden on small mobile) */}
      <div className="hidden md:flex md:w-1/2 p-12 flex-col justify-between z-10 bg-slate-900/40 backdrop-blur-sm border-r border-slate-800/50">
        <div>
          <div className="flex items-center gap-3 mb-16">
            <div className="p-3 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              ElevateEdu
            </span>
          </div>
          
          <div className="space-y-6 max-w-lg">
            <h1 className="text-5xl font-extrabold leading-tight">
              The Next Generation <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Learning Experience
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Connect, engage, and learn in our AI-powered virtual classroom. Experience real-time emotion tracking, interactive whiteboards, and immersive discussions.
            </p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span>© 2026 ElevateEdu</span>
            <div className="w-1 h-1 rounded-full bg-slate-700"></div>
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
            <div className="w-1 h-1 rounded-full bg-slate-700"></div>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 z-10 flex-1">
        <div className="w-full max-w-md bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl">
          
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-slate-400">Please sign in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Role Selection */}
            <div className="flex p-1 bg-slate-950/50 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                  role === 'student' 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => setRole('teacher')}
                className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                  role === 'teacher' 
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                Teacher
              </button>
            </div>

            {/* Input Fields */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-medium text-slate-300">Password</label>
                  <a href="#" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Forgot?</a>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${
                role === 'student'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/25'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-purple-500/25'
              }`}
            >
              Sign In to {role === 'student' ? 'Learn' : 'Teach'}
              <ChevronRight className="w-5 h-5" />
            </button>
            
            {/* Demo Hint */}
            <div className="mt-6 text-center text-sm text-slate-500 bg-slate-950/50 rounded-lg p-3 border border-slate-800/50">
              <p>Demo Mode: Any email/password will work.</p>
              <p className="text-xs mt-1 text-slate-400">Select role to route to correct dashboard.</p>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
