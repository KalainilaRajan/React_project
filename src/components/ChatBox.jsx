import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile, Frown, Meh, AlertCircle } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const ChatBox = () => {
  const { chatMessages, sendMessage } = useSession();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  // Mock Sentiment Analysis logic
  const analyzeSentiment = (text) => {
    const lower = text.toLowerCase();
    const positiveWords = ['great', 'awesome', 'happy', 'good', 'thanks', 'understand', 'yes', 'cool'];
    const negativeWords = ['confused', 'lost', 'no', 'bad', 'help', 'stuck', 'error', 'wrong'];
    
    let posCount = 0;
    let negCount = 0;

    positiveWords.forEach(word => { if (lower.includes(word)) posCount++; });
    negativeWords.forEach(word => { if (lower.includes(word)) negCount++; });

    if (posCount > negCount) return 'positive';
    if (negCount > posCount) return 'negative';
    return 'neutral';
  };

  const SentimentIcon = ({ type }) => {
    switch(type) {
      case 'positive': return <Smile size={16} className="text-green-500" />;
      case 'negative': return <Frown size={16} className="text-red-500" />;
      default: return <Meh size={16} className="text-gray-400" />;
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Analyze before sending
    const sentiment = analyzeSentiment(input);
    sendMessage(input, sentiment);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
        <h3 className="font-bold text-gray-800">Class Chat</h3>
        <div className="flex items-center space-x-1 text-xs text-gray-500 bg-white px-2 py-1 rounded-full shadow-sm border border-gray-200">
           <AlertCircle size={12} className="text-indigo-500" />
           <span>Sentiment AI Active</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fcfcfc]">
        {chatMessages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.type === 'system' ? 'items-center my-4' : msg.sender.includes('You') ? 'items-end' : 'items-start'}`}>
            
            {msg.type === 'system' ? (
              <span className="bg-indigo-50 text-indigo-700 text-xs font-medium px-4 py-1.5 rounded-full">
                {msg.text}
              </span>
            ) : (
              <div className={`max-w-[85%] ${msg.sender.includes('You') ? 'order-1' : 'order-2'}`}>
                {/* Sender Name & Mood */}
                {!msg.sender.includes('You') && (
                  <div className="flex items-center space-x-2 mb-1 pl-1">
                    <span className="text-xs font-semibold text-gray-600">{msg.sender}</span>
                    <SentimentIcon type={msg.sentiment} />
                  </div>
                )}
                {/* message bubble */}
                <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                   msg.sender.includes('You') 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-sm' 
                    : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm'
                }`}>
                  <p>{msg.text}</p>
                </div>
                {msg.sender.includes('You') && (
                  <div className="flex justify-end mt-1 pr-1 items-center space-x-1">
                     <span className="text-[10px] text-gray-400">{msg.time}</span>
                     <SentimentIcon type={msg.sentiment} />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <form onSubmit={handleSend} className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message... (try 'happy' or 'confused')"
            className="w-full bg-gray-50 border border-gray-200 text-sm rounded-full pl-4 pr-12 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
          <button 
            type="submit"
            disabled={!input.trim()}
            className="absolute right-2 w-8 h-8 flex items-center justify-center bg-purple-600 text-white rounded-full hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={14} className="ml-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBox;