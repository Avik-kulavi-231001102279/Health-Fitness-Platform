import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Droplets, Plus, Undo2, Trash2, Settings,
  Clock, CheckCircle2, Bell, HeartPulse
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

// Smoothly interpolates numeric displays (ml, %) in sync with the slow water rise
function useAnimatedNumber(targetValue, duration = 2400) {
  const [displayValue, setDisplayValue] = useState(targetValue);
  const currentRef = useRef(targetValue);
  const rafRef = useRef(null);

  useEffect(() => {
    const startValue = currentRef.current;
    const endValue = Number(targetValue) || 0;
    if (startValue === endValue) return;

    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // easeInOutSine — matches [0.37, 0, 0.63, 1] wave fill transition
      const eased = -(Math.cos(Math.PI * progress) - 1) / 2;
      const nextVal = startValue + (endValue - startValue) * eased;
      currentRef.current = nextVal;
      setDisplayValue(Math.round(nextVal));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentRef.current = endValue;
        setDisplayValue(Math.round(endValue));
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [targetValue, duration]);

  return displayValue;
}

const RISING_BUBBLES = [
  { left: '16%', size: 5, delay: '0s', duration: '3.6s' },
  { left: '34%', size: 7, delay: '0.9s', duration: '4.2s' },
  { left: '54%', size: 4, delay: '1.7s', duration: '3.3s' },
  { left: '72%', size: 6, delay: '0.4s', duration: '4.5s' },
  { left: '84%', size: 5, delay: '2.1s', duration: '3.9s' },
];

export default function WaterTracker() {
  const [loading, setLoading] = useState(true);
  const [waterData, setWaterData] = useState({
    total: 0,
    goal: 2500,
    remaining: 2500,
    percentage: 0,
    logs: []
  });
  const [history, setHistory] = useState([]);
  const [customAmount, setCustomAmount] = useState('');
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [newGoal, setNewGoal] = useState('2500');
  const [isPouring, setIsPouring] = useState(false);
  const pourTimerRef = useRef(null);
  const [notificationPermission, setNotificationPermission] = useState(
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'default'
  );

  const triggerPourEffect = () => {
    setIsPouring(true);
    if (pourTimerRef.current) clearTimeout(pourTimerRef.current);
    pourTimerRef.current = setTimeout(() => setIsPouring(false), 2400);
  };

  useEffect(() => {
    return () => {
      if (pourTimerRef.current) clearTimeout(pourTimerRef.current);
    };
  }, []);

  const fetchWaterData = async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      const [todayRes, historyRes] = await Promise.all([
        api.get('/progress/water/today'),
        api.get('/progress/water/history?days=7')
      ]);

      if (todayRes.data) {
        setWaterData(todayRes.data);
        setNewGoal(String(todayRes.data.goal || 2500));
      }
      if (historyRes.data) {
        setHistory(historyRes.data);
      }
    } catch (err) {
      if (!silent) toast.error('Failed to load hydration data');
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchWaterData();
  }, []);

  const handleAddWater = async (amount) => {
    const num = parseInt(amount, 10);
    if (!num || num <= 0) {
      toast.error('Please enter a valid water amount');
      return;
    }
    if (num > 2000) {
      toast.error('Single entry cannot exceed 2,000ml for hydration safety');
      return;
    }

    // Immediately update UI so water starts rising slowly right away without waiting for 7-day history query
    const optimisticId = `temp-${Date.now()}`;
    setWaterData((prev) => {
      const nextTotal = prev.total + num;
      const goalVal = prev.goal || 2500;
      return {
        ...prev,
        total: nextTotal,
        remaining: Math.max(0, goalVal - nextTotal),
        percentage: Math.min(100, Math.round((nextTotal / goalVal) * 100)),
        logs: [{ _id: optimisticId, amount: num, date: new Date().toISOString() }, ...prev.logs]
      };
    });
    setCustomAmount('');
    triggerPourEffect();

    try {
      await api.post('/progress/water', { amount: num });
      toast.success(`Logged +${num} ml of water!`);
      fetchWaterData(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error logging water');
      fetchWaterData(true);
    }
  };

  const handleUndoLast = async () => {
    setWaterData((prev) => {
      if (!prev.logs.length) return prev;
      const [removed, ...restLogs] = prev.logs;
      const nextTotal = Math.max(0, prev.total - (removed?.amount || 0));
      const goalVal = prev.goal || 2500;
      return {
        ...prev,
        total: nextTotal,
        remaining: Math.max(0, goalVal - nextTotal),
        percentage: Math.min(100, Math.round((nextTotal / goalVal) * 100)),
        logs: restLogs
      };
    });

    try {
      const res = await api.post('/progress/water/undo');
      toast.success(res.data.message || 'Removed last entry');
      fetchWaterData(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'No entries to undo');
      fetchWaterData(true);
    }
  };

  const handleDeleteEntry = async (id) => {
    setWaterData((prev) => {
      const target = prev.logs.find((l) => l._id === id);
      const nextLogs = prev.logs.filter((l) => l._id !== id);
      const nextTotal = Math.max(0, prev.total - (target?.amount || 0));
      const goalVal = prev.goal || 2500;
      return {
        ...prev,
        total: nextTotal,
        remaining: Math.max(0, goalVal - nextTotal),
        percentage: Math.min(100, Math.round((nextTotal / goalVal) * 100)),
        logs: nextLogs
      };
    });

    try {
      await api.delete(`/progress/water/${id}`);
      toast.success('Water log entry deleted');
      fetchWaterData(true);
    } catch (err) {
      toast.error('Failed to delete entry');
      fetchWaterData(true);
    }
  };

  const handleUpdateGoal = async (e) => {
    e.preventDefault();
    const g = parseInt(newGoal, 10);
    if (!g || g < 500 || g > 6000) {
      toast.error('Daily hydration target must be between 500ml and 6,000ml');
      return;
    }

    try {
      await api.put('/progress/water/goal', { goal: g });
      toast.success(`Daily goal updated to ${g} ml`);
      setIsEditingGoal(false);
      fetchWaterData(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update goal');
    }
  };

  const requestNotificationAccess = async () => {
    if (!('Notification' in window)) {
      toast.error('Browser notifications are not supported on this device');
      return;
    }

    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);
    if (permission === 'granted') {
      toast.success('Hydration reminders enabled! We will remind you during waking hours.');
    } else {
      toast('Notification permission was not granted.', { icon: 'ℹ️' });
    }
  };

  const rawPercentage = Math.min(100, (waterData.total / (waterData.goal || 2500)) * 100);
  const percentage = Math.round(rawPercentage);
  // Reserve headroom (~10%) at 100% so all multi-layer waves remain visible and continuously undulating
  const visualFillPercent = waterData.total <= 0 ? 0 : Math.max(4, rawPercentage * 0.9);

  const animatedPercentage = useAnimatedNumber(percentage, 2400);
  const animatedTotal = useAnimatedNumber(waterData.total, 2400);
  const animatedRemaining = Math.max(0, (waterData.goal || 2500) - animatedTotal);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-dark-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 text-xs font-bold uppercase mb-2">
            <Droplets size={14} /> Fluid Balance & Vitality
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100">
            Water Hydration Tracker
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Maintain optimal cellular hydration, cognitive focus, and workout recovery.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsEditingGoal(!isEditingGoal)}
            className="btn-secondary flex items-center gap-2 text-xs py-2 px-3.5"
          >
            <Settings size={15} />
            <span>Configure Goal</span>
          </button>

          {notificationPermission !== 'granted' && (
            <button
              onClick={requestNotificationAccess}
              className="btn-secondary flex items-center gap-2 text-xs py-2 px-3.5"
              title="Enable hydration notifications"
            >
              <Bell size={15} />
              <span>Enable Reminders</span>
            </button>
          )}
        </div>
      </div>

      {/* Goal Edit Modal / Collapse */}
      <AnimatePresence>
        {isEditingGoal && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="card p-5 border border-cyan-500/30 bg-cyan-500/5 rounded-2xl"
          >
            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-2">
              <Settings size={16} className="text-cyan-500" />
              <span>Personal Daily Hydration Target</span>
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              Adult baseline is generally 35ml per kg of body weight, adjusted for athletic training and climate.
            </p>
            <form onSubmit={handleUpdateGoal} className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <input
                  type="number"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  className="input py-2 px-3 pr-12 text-sm w-44"
                  min="500"
                  max="6000"
                  step="50"
                  required
                />
                <span className="absolute right-3 top-2.5 text-xs text-gray-400 font-bold">ml</span>
              </div>
              <button type="submit" className="btn-primary py-2 px-4 text-xs font-bold">
                Save Target
              </button>
              <button
                type="button"
                onClick={() => setIsEditingGoal(false)}
                className="btn-secondary py-2 px-3 text-xs"
              >
                Cancel
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hydration Visualizer & Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Water Level Card */}
        <div className="card p-6 flex flex-col items-center justify-center relative overflow-hidden border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900">
          <div className="relative w-48 h-64 border-4 border-cyan-500/45 dark:border-cyan-400/35 rounded-b-[2rem] rounded-t-xl bg-gradient-to-b from-gray-50 to-cyan-50/40 dark:from-dark-800/70 dark:to-dark-900/90 overflow-hidden flex flex-col justify-end shadow-inner mb-4">
            {/* Subtle Glass Measurement Scale Ticks */}
            <div className="absolute left-2 inset-y-3 flex flex-col justify-between pointer-events-none z-20 opacity-45">
              {[100, 75, 50, 25].map((mark) => (
                <div key={mark} className="flex items-center gap-1">
                  <span className="w-2.5 h-[1.5px] bg-gray-400 dark:bg-gray-500 rounded-full" />
                  <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500">{mark}%</span>
                </div>
              ))}
            </div>

            {/* Subtle Vertical Glass Highlight */}
            <div className="absolute left-1.5 top-2 bottom-4 w-2.5 rounded-full bg-gradient-to-r from-white/35 to-transparent pointer-events-none z-20" />

            {/* Slowly Rising Liquid Column with Always-Rippling Multi-Layer Waves */}
            <motion.div
              initial={{ height: '0%' }}
              animate={{ height: `${visualFillPercent}%` }}
              transition={{ duration: 2.4, ease: [0.37, 0, 0.63, 1] }}
              className="w-full relative shrink-0"
              style={{
                background: 'linear-gradient(180deg, #22d3ee 0%, #06b6d4 48%, #0284c7 100%)',
              }}
            >
              {/* Continuous Rippling Wave Layers Welded to Water Surface */}
              <div
                className={`absolute inset-x-0 bottom-[calc(100%-2px)] h-7 overflow-hidden pointer-events-none transition-opacity duration-500 ${
                  waterData.total > 0 ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="w-full h-full relative animate-water-bob">
                  {/* Back Wave */}
                  <svg
                    viewBox="0 0 400 26"
                    preserveAspectRatio="none"
                    className="absolute bottom-[2px] left-0 max-w-none animate-water-wave-slow"
                    style={{ width: '200%', height: '24px' }}
                  >
                    <path
                      d="M 0 11 Q 50 1, 100 11 T 200 11 T 300 11 T 400 11 L 400 26 L 0 26 Z"
                      fill="rgba(56, 189, 248, 0.45)"
                    />
                  </svg>

                  {/* Middle Counter-Wave */}
                  <svg
                    viewBox="0 0 400 24"
                    preserveAspectRatio="none"
                    className="absolute bottom-[1px] left-0 max-w-none animate-water-wave-right"
                    style={{ width: '200%', height: '21px' }}
                  >
                    <path
                      d="M 0 12 Q 50 3, 100 12 T 200 12 T 300 12 T 400 12 L 400 24 L 0 24 Z"
                      fill="rgba(14, 165, 233, 0.58)"
                    />
                  </svg>

                  {/* Front Seamless Surface Wave + Shimmer Crest */}
                  <svg
                    viewBox="0 0 400 24"
                    preserveAspectRatio="none"
                    className="absolute bottom-0 left-0 max-w-none animate-water-wave-left"
                    style={{ width: '200%', height: '19px' }}
                  >
                    <path
                      d="M 0 12 Q 50 2, 100 12 T 200 12 T 300 12 T 400 12 L 400 24 L 0 24 Z"
                      fill="#22d3ee"
                    />
                    <path
                      d="M 0 12 Q 50 2, 100 12 T 200 12 T 300 12 T 400 12"
                      fill="none"
                      stroke={isPouring ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.5)'}
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>

              {/* Rising Micro-Bubbles Inside Water */}
              {waterData.total > 0 && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {RISING_BUBBLES.map((b, idx) => (
                    <span
                      key={idx}
                      className="absolute bottom-1 rounded-full bg-white/40 transition-transform duration-500"
                      style={{
                        left: b.left,
                        width: `${b.size}px`,
                        height: `${b.size}px`,
                        animation: `bubbleRise ${b.duration} ease-in infinite`,
                        animationDelay: b.delay,
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>

            {/* High-Contrast Frosted Percentage Text Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-20">
              <div className="px-4 py-2 rounded-2xl bg-white/75 dark:bg-dark-900/65 backdrop-blur-sm border border-white/50 dark:border-white/10 shadow-sm">
                <span className="text-4xl font-black text-gray-900 dark:text-gray-100 block leading-none tabular-nums">
                  {animatedPercentage}%
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-300 mt-1 block">
                  Of Goal
                </span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-black text-cyan-600 dark:text-cyan-400 tabular-nums">
              {animatedTotal.toLocaleString()} <span className="text-xs font-semibold text-gray-400">/ {waterData.goal.toLocaleString()} ml</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 tabular-nums">
              {animatedRemaining > 0
                ? `${animatedRemaining.toLocaleString()} ml remaining today`
                : 'Target achieved! Superb hydration today.'}
            </p>
          </div>
        </div>

        {/* Quick Add & Controls Card */}
        <div className="lg:col-span-2 card p-6 flex flex-col justify-between border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <Plus size={18} className="text-cyan-500" />
                <span>Quick Log Hydration</span>
              </h2>

              {waterData.logs.length > 0 && (
                <button
                  onClick={handleUndoLast}
                  className="text-xs font-semibold text-gray-500 hover:text-cyan-600 dark:hover:text-cyan-400 flex items-center gap-1 transition-colors"
                >
                  <Undo2 size={14} />
                  <span>Undo Last Log</span>
                </button>
              )}
            </div>

            {/* Quick Add Preset Buttons */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <button
                onClick={() => handleAddWater(150)}
                className="p-4 rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 hover:border-cyan-500 dark:hover:border-cyan-500 text-center transition-all active:scale-95 group"
              >
                <Droplets size={20} className="mx-auto mb-1 text-cyan-500 group-hover:scale-110 transition-transform" />
                <span className="text-base font-black text-gray-900 dark:text-gray-100 block">+150 ml</span>
                <span className="text-[10px] text-gray-400 uppercase font-semibold">Small Glass</span>
              </button>

              <button
                onClick={() => handleAddWater(250)}
                className="p-4 rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 hover:border-cyan-500 dark:hover:border-cyan-500 text-center transition-all active:scale-95 group"
              >
                <Droplets size={20} className="mx-auto mb-1 text-cyan-500 group-hover:scale-110 transition-transform" />
                <span className="text-base font-black text-gray-900 dark:text-gray-100 block">+250 ml</span>
                <span className="text-[10px] text-gray-400 uppercase font-semibold">Standard Cup</span>
              </button>

              <button
                onClick={() => handleAddWater(500)}
                className="p-4 rounded-xl border border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 hover:border-cyan-500 dark:hover:border-cyan-500 text-center transition-all active:scale-95 group"
              >
                <Droplets size={20} className="mx-auto mb-1 text-cyan-500 group-hover:scale-110 transition-transform" />
                <span className="text-base font-black text-gray-900 dark:text-gray-100 block">+500 ml</span>
                <span className="text-[10px] text-gray-400 uppercase font-semibold">Water Bottle</span>
              </button>
            </div>

            {/* Custom Amount Input Form */}
            <div className="mb-6">
              <label className="label text-xs">Custom Hydration Amount</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="number"
                    placeholder="Enter amount (e.g. 350)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="input py-2.5 px-3 pr-12 text-sm"
                    min="10"
                    max="2000"
                  />
                  <span className="absolute right-3 top-3 text-xs text-gray-400 font-bold">ml</span>
                </div>
                <button
                  onClick={() => handleAddWater(customAmount)}
                  className="btn-primary py-2.5 px-6 text-xs font-bold shrink-0"
                >
                  Log Custom
                </button>
              </div>
            </div>
          </div>

          {/* Safety & Health Fluid Guardrail Disclaimer */}
          <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-start gap-3">
            <HeartPulse size={18} className="text-cyan-500 shrink-0 mt-0.5" />
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              <strong>Health & Hydration Guidance:</strong> Sip water steadily across your active hours. Never force excessive consumption. If you have cardiovascular, kidney, or medically prescribed fluid restrictions, always prioritize your doctor's instructions.
            </p>
          </div>
        </div>
      </div>

      {/* Today's Log Entries Table */}
      <div className="card p-6 border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Clock size={18} className="text-cyan-500" />
            <span>Today's Hydration Entries</span>
          </span>
          <span className="text-xs font-semibold text-gray-400">
            {waterData.logs.length} logged
          </span>
        </h2>

        {waterData.logs.length === 0 ? (
          <div className="p-8 text-center text-xs text-gray-400">
            <Droplets size={32} className="mx-auto text-gray-300 dark:text-gray-600 mb-2" />
            <p className="font-semibold text-gray-600 dark:text-gray-300">No water logged yet today.</p>
            <p className="text-gray-400 text-[11px] mt-0.5">Click any quick-add button above to start your daily streak.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-dark-800">
            {waterData.logs.map((log) => (
              <div key={log._id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-500">
                    <Droplets size={16} />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-gray-900 dark:text-gray-100 block">
                      +{log.amount} ml
                    </span>
                    <span className="text-[11px] text-gray-400">
                      Logged at {new Date(log.date || log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteEntry(log._id)}
                  className="p-1.5 text-gray-400 hover:text-rose-500 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors"
                  title="Delete entry"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 7-Day Hydration History */}
      {history.length > 0 && (
        <div className="card p-6 border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
            7-Day Hydration History
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {history.map((day) => {
              const dayMet = day.total >= waterData.goal;
              return (
                <div
                  key={day.date}
                  className={`p-3 rounded-xl border text-center ${
                    dayMet
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : 'border-gray-100 dark:border-dark-800 bg-gray-50/50 dark:bg-dark-800/30'
                  }`}
                >
                  <span className="text-[11px] font-bold text-gray-500 block mb-1">
                    {new Date(day.date).toLocaleDateString([], { weekday: 'short', month: 'numeric', day: 'numeric' })}
                  </span>
                  <span className={`text-base font-black ${dayMet ? 'text-emerald-500' : 'text-gray-800 dark:text-gray-200'}`}>
                    {day.total} ml
                  </span>
                  {dayMet && (
                    <span className="text-[10px] font-bold text-emerald-500 flex items-center justify-center gap-0.5 mt-1">
                      <CheckCircle2 size={10} /> Met
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
