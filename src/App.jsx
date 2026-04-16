import React, { useState } from 'react';
import { Mic, CheckCircle, RefreshCcw, Send, MapPin, Tag, Clock, Copy, ShieldAlert, ArrowLeft, Search, Filter } from 'lucide-react';

const initialComplaints = [
  { id: 'JA-2026-83194', category: 'Water Supply', summary: 'No water since 3 days in block C', location: 'Phase 2, Noida', status: 'In Progress' },
  { id: 'JA-2026-12948', category: 'Electricity', summary: 'Frequent power cuts during the night', location: 'Dwarka Sector 21', status: 'Pending' },
  { id: 'JA-2026-44821', category: 'Garbage', summary: 'Garbage pile not cleared for a week', location: 'Koramangala, BLR', status: 'Resolved' },
  { id: 'JA-2026-55928', category: 'Roads & Infrastructure', summary: 'Street light broken on main road', location: 'Bandra West, Mum', status: 'Pending' },
  { id: 'JA-2026-22941', category: 'Public Nuisance', summary: 'Loud music from illegal construction', location: 'Andheri East', status: 'Resolved' },
  { id: 'JA-2026-99212', category: 'Public Health', summary: 'Mosquito breeding near open drain', location: 'Sector 5, Salt Lake', status: 'In Progress' }
];

function App() {
  const [view, setView] = useState("home"); // 'home' | 'success' | 'admin'
  const [complaints, setComplaints] = useState(initialComplaints);
  const [currentComplaint, setCurrentComplaint] = useState(null);
  
  // Home View State
  const [recordState, setRecordState] = useState('idle'); // 'idle' | 'recording' | 'processing' | 'done'

  // Admin View State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Dummy current session data
  const dummyTranscript = "Yahan road pe bada gadda hai, bahut accident ho rahe hain";
  const dummyCategory = "Roads & Infrastructure";
  const dummyLocation = "Sector 14, Gurugram";
  
  const generateComplaintId = () => {
    return 'JA-2026-' + Math.floor(10000 + Math.random() * 90000);
  };

  const handleMicClick = () => {
    if (recordState !== 'idle') return;
    setRecordState('recording');
    setTimeout(() => {
      setRecordState('processing');
      setTimeout(() => {
        setRecordState('done');
      }, 1500);
    }, 3000);
  };

  const handleReRecord = () => {
    setRecordState('idle');
  };

  const handleSubmit = () => {
    const newComplaint = {
      id: generateComplaintId(),
      category: dummyCategory,
      summary: dummyTranscript,
      location: dummyLocation,
      status: 'Pending'
    };
    setComplaints([newComplaint, ...complaints]);
    setCurrentComplaint(newComplaint);
    setView('success');
    setRecordState('idle'); // reset for next time
  };

  const handleCopyId = () => {
    if (currentComplaint) {
      navigator.clipboard.writeText(currentComplaint.id);
      alert('Complaint ID copied to clipboard!');
    }
  };

  // Admin filter logic
  const filteredComplaints = complaints.filter(c => {
    const matchSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchCategory = categoryFilter === 'All' || c.category === categoryFilter;
    return matchSearch && matchStatus && matchCategory;
  });

  const uniqueCategories = ['All', ...new Set(complaints.map(c => c.category))];

  // ============================
  // VIEW: CITIZEN HOME
  // ============================
  if (view === "home") {
    return (
      <div className="min-h-screen bg-jan-navy text-white font-sans flex flex-col justify-between items-center px-4 py-6 relative">
        <div className="w-full max-w-md flex justify-end">
           <button 
             onClick={() => setView('admin')}
             className="text-xs flex items-center gap-1 opacity-70 hover:opacity-100 hover:text-jan-saffron transition-all"
           >
             <ShieldAlert size={14} /> Admin Login
           </button>
        </div>

        <div className="text-center mt-2">
          <h1 className="text-4xl font-bold tracking-tight mb-2 flex items-center justify-center gap-2 text-jan-saffron drop-shadow-md">
            Jan Awaaz
          </h1>
          <p className="text-lg opacity-80 font-medium">Your voice, your right</p>
        </div>

        <div className="w-full max-w-md mx-auto flex-1 flex flex-col items-center justify-center -mt-4">
          {(recordState === 'idle' || recordState === 'recording' || recordState === 'processing') && (
            <div className="flex flex-col items-center justify-center space-y-8 min-h-[300px]">
              <button
                onClick={handleMicClick}
                disabled={recordState !== 'idle'}
                className={`relative group rounded-full flex items-center justify-center transition-all duration-300
                  ${recordState === 'idle' 
                    ? 'w-32 h-32 bg-jan-saffron hover:bg-yellow-500 shadow-[0_0_40px_rgba(245,158,11,0.4)] cursor-pointer hover:shadow-[0_0_60px_rgba(245,158,11,0.6)] hover:scale-105' 
                    : recordState === 'recording'
                    ? 'w-36 h-36 bg-red-500 animate-pulse shadow-[0_0_60px_rgba(239,68,68,0.6)] cursor-not-allowed'
                    : 'w-32 h-32 bg-blue-500 cursor-not-allowed'}`}
              >
                {recordState === 'idle' && <Mic size={48} className="text-white relative z-10" />}
                {recordState === 'recording' && <Mic size={56} className="text-white relative z-10 animate-pulse" />}
                {recordState === 'processing' && (
                  <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                )}
                {recordState === 'idle' && (
                   <div className="absolute inset-0 rounded-full bg-jan-saffron opacity-20 group-hover:animate-ping mix-blend-screen" />
                )}
              </button>

              <div className="text-2xl font-semibold tracking-wide">
                {recordState === 'idle' && <span className="text-white opacity-90">Tap to speak</span>}
                {recordState === 'recording' && <span className="text-red-400">Recording...</span>}
                {recordState === 'processing' && <span className="text-blue-400">Processing...</span>}
              </div>
            </div>
          )}

          {recordState === 'done' && (
            <div className="w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-2xl animate-fade-in divide-y divide-white/10">
              <div className="pb-5">
                <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold mb-2">Transcript</p>
                <div className="bg-jan-navy border border-white/10 rounded-xl p-4 italic text-lg leading-relaxed shadow-inner">
                  "{dummyTranscript}"
                </div>
              </div>

              <div className="pt-5 space-y-4">
                <p className="text-sm text-gray-400 uppercase tracking-widest font-semibold mb-1">Detected Details</p>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-jan-saffron/20 text-jan-saffron rounded-lg">
                    <Tag size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Category</p>
                    <p className="font-semibold text-[15px]">{dummyCategory}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Location</p>
                    <p className="font-semibold text-[15px]">{dummyLocation}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Time</p>
                    <p className="font-semibold text-[15px]">
                      {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="w-full max-w-md pb-8">
          {recordState === 'done' ? (
             <div className="flex flex-col gap-3">
               <button 
                onClick={handleSubmit}
                className="w-full py-4 bg-jan-saffron text-jan-navy font-bold text-lg rounded-xl shadow-[0_4px_14px_0_rgba(245,158,11,0.39)] hover:shadow-[0_6px_20px_rgba(245,158,11,0.23)] hover:bg-[#fbbf24] transition-all flex items-center justify-center gap-2"
               >
                 <Send size={20} />
                 Submit Complaint
               </button>
               <button 
                onClick={handleReRecord}
                className="w-full py-4 bg-transparent border border-white/20 text-white font-semibold text-lg rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-2"
               >
                 <RefreshCcw size={20} />
                 Re-record
               </button>
             </div>
          ) : (
            <div className="h-28"></div>
          )}
        </div>
      </div>
    );
  }

  // ============================
  // VIEW: SUCCESS PAGE
  // ============================
  if (view === "success" && currentComplaint) {
    return (
      <div className="min-h-screen bg-jan-navy text-white font-sans flex flex-col items-center justify-center px-4 py-8 relative">
        <div className="w-full max-w-md flex flex-col items-center">
          <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6 animate-bounce">
            <CheckCircle size={56} />
          </div>
          <h1 className="text-3xl font-bold mb-2">Complaint Submitted!</h1>
          <p className="text-gray-400 text-center mb-8">Authorities have been notified and it is now recorded in our system.</p>

          <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 text-center space-y-4 shadow-lg backdrop-blur-sm">
            <div>
               <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Complaint ID</p>
               <div className="flex items-center justify-center gap-3">
                 <span className="text-2xl font-mono text-jan-saffron font-bold">{currentComplaint.id}</span>
                 <button onClick={handleCopyId} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-300">
                   <Copy size={18} />
                 </button>
               </div>
            </div>
            <hr className="border-white/10" />
            <div className="flex flex-col gap-2 pt-2">
               <div className="flex justify-between items-center text-sm">
                 <span className="text-gray-400">Category</span>
                 <span className="font-semibold">{currentComplaint.category}</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                 <span className="text-gray-400">Location</span>
                 <span className="font-semibold text-right">{currentComplaint.location}</span>
               </div>
            </div>
          </div>

          <div className="w-full flex justify-center space-x-4">
            <button 
              onClick={() => setView('admin')}
              className="flex-1 py-4 bg-jan-saffron text-jan-navy font-bold rounded-xl shadow-lg hover:bg-yellow-500 transition-all flex justify-center items-center gap-2"
            >
              <ShieldAlert size={18} /> Admin View
            </button>
            <button 
              onClick={() => setView('home')}
              className="flex-1 py-4 bg-white/10 text-white font-bold rounded-xl shadow-lg hover:bg-white/20 transition-all text-center border border-white/10"
            >
              New Complaint
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============================
  // VIEW: ADMIN DASHBOARD
  // ============================
  if (view === "admin") {
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans p-4 sm:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
               <button 
                 onClick={() => setView("home")}
                 className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full transition-colors"
               >
                 <ArrowLeft size={20} className="text-gray-700" />
               </button>
               <div>
                  <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <ShieldAlert className="text-jan-saffron" />
                    Admin Dashboard
                  </h1>
                  <p className="text-sm text-gray-500">Jan Awaaz Complaint Management System</p>
               </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-jan-saffron">
                <Search size={18} className="text-gray-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Search by ID..." 
                  className="w-full outline-none text-sm"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-white">
                <Filter size={18} className="text-gray-400 mr-2" />
                <select 
                  className="w-full outline-none text-sm bg-transparent"
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-white">
                <Tag size={18} className="text-gray-400 mr-2" />
                <select 
                  className="w-full outline-none text-sm bg-transparent"
                  value={categoryFilter}
                  onChange={e => setCategoryFilter(e.target.value)}
                >
                  {uniqueCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
                    <th className="px-6 py-4 font-semibold">Complaint ID</th>
                    <th className="px-6 py-4 font-semibold">Category</th>
                    <th className="px-6 py-4 font-semibold">Summary</th>
                    <th className="px-6 py-4 font-semibold">Location</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm">
                  {filteredComplaints.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                        No complaints found matching criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredComplaints.map((complaint) => (
                      <tr key={complaint.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-mono font-medium text-gray-900">{complaint.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                           <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium">
                             {complaint.category}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-gray-700 max-w-md truncate" title={complaint.summary}>
                          {complaint.summary}
                        </td>
                        <td className="px-6 py-4 text-gray-600">{complaint.location}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {complaint.status === 'Pending' && (
                             <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                               <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> Pending
                             </span>
                          )}
                          {complaint.status === 'In Progress' && (
                             <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                               <span className="w-1.5 h-1.5 rounded-full bg-yellow-600"></span> In Progress
                             </span>
                          )}
                          {complaint.status === 'Resolved' && (
                             <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                               <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Resolved
                             </span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
        </div>
      </div>
    );
  }

  // Fallback
  return null;
}

export default App;
