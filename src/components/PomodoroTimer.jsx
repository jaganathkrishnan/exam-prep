import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function PomodoroTimer() {
  const [mode, setMode] = useState('work'); // 'work' | 'break'
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  const workTime = 25 * 60;
  const breakTime = 5 * 60;

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      if (mode === 'work') {
        setSessions((s) => s + 1);
        setMode('break');
        setTimeLeft(breakTime);
      } else {
        setMode('work');
        setTimeLeft(workTime);
      }
      setIsRunning(false);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft, mode]);

  const reset = () => {
    setIsRunning(false);
    setMode('work');
    setTimeLeft(workTime);
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="pomodoro">
      <div className="pomodoro-label" style={{ marginBottom: 8 }}>
        {mode === 'work' ? '🎯 Focus Time' : '☕ Break Time'}
      </div>
      <div className="pomodoro-time">
        {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      </div>
      <div className="pomodoro-controls">
        <button className="btn btn-primary btn-sm" onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? <Pause size={16} /> : <Play size={16} />}
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={reset}>
          <RotateCcw size={16} /> Reset
        </button>
      </div>
      <div className="pomodoro-label" style={{ marginTop: 10 }}>
        Sessions completed: {sessions}
      </div>
    </div>
  );
}
