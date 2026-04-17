import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { User, Bell, Shield, Palette, Smartphone, Globe, Lock, CreditCard, HelpCircle } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const Settings = () => {
  const { user } = useSession();
  const [activeTab, setActiveTab] = useState('account');

  const tabs = [
    { id: 'account', label: 'Account', icon: <User size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'privacy', label: 'Privacy & Security', icon: <Shield size={18} /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-[#f3f4f6]">
      <Sidebar />
      <div className="flex-1 flex flex-col items-center overflow-y-auto w-full ml-64 p-8">
        <div className="w-full max-w-5xl">
          <Header />
          
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-500 mt-1">Manage your account preferences and settings</p>
          </div>

          <div className="bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[600px]">
            {/* Sidebar Tabs */}
            <div className="w-full md:w-64 bg-gray-50 border-r border-gray-100 p-6 flex flex-col">
              <div className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                      activeTab === tab.id
                        ? 'bg-purple-100 text-purple-700 shadow-sm'
                        : 'text-gray-600 hover:bg-white hover:text-gray-900'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-gray-200/60 space-y-1">
                <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-white transition-colors text-sm font-medium">
                  <HelpCircle size={18} />
                  <span>Help Center</span>
                </button>
                <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors text-sm font-medium">
                  <Lock size={18} />
                  <span>Log out everywhere</span>
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 p-8 md:p-10">
              
              {/* Account Settings */}
              {activeTab === 'account' && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">First Name</label>
                        <input type="text" defaultValue={user?.name?.split(' ')[0] || "Claudia"} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Last Name</label>
                        <input type="text" defaultValue={user?.name?.split(' ')[1] || "Alves"} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" defaultValue={`${user?.name?.toLowerCase().replace(' ', '.') || 'claudia.alves'}@university.edu`} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Phone Number</label>
                        <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Location</label>
                        <input type="text" defaultValue="San Francisco, CA" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all" />
                      </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition-colors shadow-sm">
                        Save Changes
                      </button>
                    </div>
                  </div>

                  <hr className="border-gray-100" />

                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Language & Region</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Language</label>
                        <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-white">
                          <option>English (US)</option>
                          <option>Spanish</option>
                          <option>French</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Time Zone</label>
                        <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-white">
                          <option>(GMT-08:00) Pacific Time</option>
                          <option>(GMT-05:00) Eastern Time</option>
                          <option>(GMT+00:00) UTC</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Settings */}
              {activeTab === 'notifications' && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Notification Preferences</h2>
                    <p className="text-gray-500 text-sm mb-6">Choose how and when you want to be notified.</p>
                    
                    <div className="space-y-4">
                      {[
                        { title: 'Course Updates', desc: 'Announcements, new materials, and syllabus changes' },
                        { title: 'Assignment Deadlines', desc: 'Reminders for upcoming due dates (24h and 1h before)' },
                        { title: 'Grades Posted', desc: 'When teachers publish grades or feedback' },
                        { title: 'Direct Messages', desc: 'Messages from peers or instructors' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <div>
                            <p className="font-medium text-gray-900">{item.title}</p>
                            <p className="text-sm text-gray-500 mt-0.5">{item.desc}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <label className="flex items-center cursor-pointer">
                              <div className="relative">
                                <input type="checkbox" className="sr-only" defaultChecked={i !== 3} />
                                <div className={`block w-10 h-6 rounded-full transition-colors ${i !== 3 ? 'bg-purple-500' : 'bg-gray-300'}`}></div>
                                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${i !== 3 ? 'transform translate-x-4' : ''}`}></div>
                              </div>
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Notification Channels</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 border border-gray-200 rounded-2xl flex items-start space-x-4">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                          <Globe size={20} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">Push Notifications</p>
                          <p className="text-xs text-gray-500 mt-1">Receive in browser</p>
                        </div>
                      </div>
                      <div className="p-4 border border-gray-200 rounded-2xl flex items-start space-x-4">
                        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                          <Smartphone size={20} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">SMS Alerts</p>
                          <p className="text-xs text-gray-500 mt-1">For urgent updates</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Additional Tabs Placeholders */}
              {(activeTab === 'privacy' || activeTab === 'appearance') && (
                <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in duration-300">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mb-4">
                    {activeTab === 'privacy' ? <Shield size={32} /> : <Palette size={32} />}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {activeTab === 'privacy' ? 'Privacy Settings' : 'Appearance Settings'}
                  </h3>
                  <p className="text-gray-500 max-w-sm">
                    This section is currently under development. Check back later for more customized options!
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
