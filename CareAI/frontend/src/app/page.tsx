"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Brain, HeartPulse, Stethoscope, AlertTriangle, User, ShieldAlert, Cpu } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const generateVitalsData = () => {
  return Array.from({ length: 20 }).map((_, i) => ({
    time: i,
    hr: 75 + Math.random() * 15,
    spo2: 96 + Math.random() * 4,
  }));
};

export default function CareAIAttempt() {
  const [vitalsData, setVitalsData] = useState(generateVitalsData());
  const [criticalAlert, setCriticalAlert] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setVitalsData(prev => {
        const newData = [...prev.slice(1), {
          time: prev[prev.length - 1].time + 1,
          hr: criticalAlert ? 110 + Math.random() * 30 : 75 + Math.random() * 15,
          spo2: criticalAlert ? 85 + Math.random() * 5 : 96 + Math.random() * 4,
        }];
        return newData;
      });

      if (Math.random() > 0.95) {
        setCriticalAlert(true);
        setTimeout(() => setCriticalAlert(false), 8000);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [criticalAlert]);

  return (
    <main className="min-h-screen bg-[#06080F] text-slate-200 font-sans overflow-hidden p-6 selection:bg-primary/30">
      {/* Header */}
      <header className="flex items-center justify-between mb-8 pb-4 border-b border-white/5 relative z-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Cpu className="w-10 h-10 text-primary animate-pulse-slow" />
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              CARE AI OS
            </h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">Unified Autonomous Intelligence</p>
          </div>
        </div>

        <div className="flex gap-6">
          <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full border-primary/20">
            <Brain className="w-4 h-4 text-accent" />
            <span className="text-sm font-mono">AI Agents: 14 Active</span>
          </div>
          <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full">
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-mono text-emerald-400">System Secure</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6 relative z-10">
        {/* Left Column - Live Monitoring */}
        <div className="col-span-8 flex flex-col gap-6">
          {/* Main Chart Area */}
          <motion.div 
            className="glass-panel rounded-3xl p-6 relative overflow-hidden"
            animate={{ 
              borderColor: criticalAlert ? 'rgba(239, 68, 68, 0.5)' : 'rgba(255, 255, 255, 0.1)',
              boxShadow: criticalAlert ? '0 0 40px rgba(239, 68, 68, 0.1)' : '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}
          >
            {criticalAlert && (
              <div className="absolute top-0 left-0 w-full h-1 bg-destructive animate-pulse" />
            )}
            
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <HeartPulse className="text-primary" /> ICU Continuous Stream
              </h2>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono border border-primary/20">Live Vitals</span>
              </div>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={vitalsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                  <Line type="monotone" dataKey="hr" stroke="#0ea5e9" strokeWidth={3} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="spo2" stroke="#8b5cf6" strokeWidth={3} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            {/* Real-time Ticker */}
            <div className="mt-4 grid grid-cols-4 gap-4">
              <div className="bg-black/40 rounded-xl p-4 border border-white/5">
                <div className="text-slate-400 text-xs mb-1 font-mono uppercase">Heart Rate</div>
                <div className={`text-3xl font-bold ${criticalAlert ? 'text-destructive' : 'text-primary'}`}>
                  {vitalsData[vitalsData.length - 1].hr.toFixed(0)} <span className="text-sm font-normal text-slate-500">bpm</span>
                </div>
              </div>
              <div className="bg-black/40 rounded-xl p-4 border border-white/5">
                <div className="text-slate-400 text-xs mb-1 font-mono uppercase">SpO2</div>
                <div className={`text-3xl font-bold ${criticalAlert ? 'text-destructive' : 'text-accent'}`}>
                  {vitalsData[vitalsData.length - 1].spo2.toFixed(1)} <span className="text-sm font-normal text-slate-500">%</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Insights & Diagnostics */}
          <div className="grid grid-cols-2 gap-6">
             <div className="glass-panel rounded-3xl p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Brain className="text-accent w-5 h-5" /> Differential Diagnosis Engine
                </h3>
                <div className="space-y-4">
                  {[
                    { condition: "Sepsis Protocol (Early)", probability: 89, color: "bg-red-500" },
                    { condition: "Respiratory Distress", probability: 45, color: "bg-orange-500" },
                    { condition: "Cardiac Arrhythmia", probability: 12, color: "bg-blue-500" }
                  ].map((diag, i) => (
                    <div key={i} className="relative">
                      <div className="flex justify-between text-sm mb-1">
                        <span>{diag.condition}</span>
                        <span className="font-mono text-slate-400">{diag.probability}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full ${diag.color}`} 
                          initial={{ width: 0 }} 
                          animate={{ width: `${diag.probability}%` }}
                          transition={{ duration: 1, delay: i * 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
             </div>

             <div className="glass-panel rounded-3xl p-6 border-accent/20">
               <h3 className="text-lg font-semibold flex items-center gap-2 mb-4 text-accent">
                 <Activity className="w-5 h-5" /> Autonomous Action Required
               </h3>
               {criticalAlert ? (
                 <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-destructive/10 border border-destructive/30 rounded-xl p-4"
                 >
                   <div className="flex items-center gap-3 text-destructive mb-2">
                     <AlertTriangle className="animate-ping-slow" />
                     <span className="font-bold">CRITICAL DETERIORATION DETECTED</span>
                   </div>
                   <p className="text-sm text-slate-300">
                     Agent ICU-01 predicts cardiac event within 15 minutes. Rapid response team auto-paged.
                   </p>
                 </motion.div>
               ) : (
                 <div className="text-slate-400 text-sm flex flex-col items-center justify-center h-full opacity-50">
                   <Activity className="w-8 h-8 mb-2" />
                   Monitoring stable patient state...
                 </div>
               )}
             </div>
          </div>
        </div>

        {/* Right Column - Patients & Global Tasks */}
        <div className="col-span-4 flex flex-col gap-6">
          <div className="glass-panel rounded-3xl p-6 flex-1 overflow-hidden flex flex-col">
            <h2 className="text-xl font-semibold flex items-center gap-2 mb-6">
              <Stethoscope className="text-primary" /> Active Ward Heatmap
            </h2>
            
            <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
              {[1, 2, 3, 4, 5, 6].map((patient) => (
                <div key={patient} className="p-4 rounded-xl bg-black/40 border border-white/5 hover:border-primary/30 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${patient === 1 ? 'bg-destructive animate-pulse' : 'bg-emerald-400'}`} />
                      <span className="font-semibold text-sm">Bed A-{10 + patient}</span>
                    </div>
                    <span className="text-xs font-mono text-slate-500">Score: {patient === 1 ? '94' : 12 + patient * 5}</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {patient === 1 
                      ? "AI Alert: Dropping SpO2. Agent assigned." 
                      : "Vitals stable. Auto-charting complete."}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-panel rounded-3xl p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
             <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-primary">System Global Status</h3>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
             </div>
             <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-black/30 rounded-lg p-3">
                  <div className="text-2xl font-bold font-mono">99.9%</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wide">Uptime</div>
                </div>
                <div className="bg-black/30 rounded-lg p-3">
                  <div className="text-2xl font-bold font-mono text-accent">12k+</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wide">Live Streams</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </main>
  );
}
