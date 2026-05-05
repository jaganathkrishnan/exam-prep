import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTodayKey } from '../../utils/storage';
import { Plus, Trash2, Check, CalendarDays } from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function Planner() {
  const { state, dispatch } = useApp();
  const [view, setView] = useState('daily');
  const todayKey = getTodayKey();
  const [newTask, setNewTask] = useState('');
  const [weeklyInput, setWeeklyInput] = useState({});

  const planner = state.planner;
  const dailyTasks = planner.daily?.[todayKey] || [];
  const weeklyTasks = planner.weekly || {};

  const addDailyTask = () => {
    if (!newTask.trim()) return;
    const updated = { ...planner, daily: { ...planner.daily, [todayKey]: [...dailyTasks, { text: newTask.trim(), done: false }] } };
    dispatch({ type: 'UPDATE_PLANNER', payload: updated });
    setNewTask('');
  };

  const toggleDailyTask = (idx) => {
    const tasks = [...dailyTasks];
    tasks[idx] = { ...tasks[idx], done: !tasks[idx].done };
    const updated = { ...planner, daily: { ...planner.daily, [todayKey]: tasks } };
    dispatch({ type: 'UPDATE_PLANNER', payload: updated });
  };

  const deleteDailyTask = (idx) => {
    const tasks = dailyTasks.filter((_, i) => i !== idx);
    const updated = { ...planner, daily: { ...planner.daily, [todayKey]: tasks } };
    dispatch({ type: 'UPDATE_PLANNER', payload: updated });
  };

  const addWeeklyTask = (day) => {
    const input = weeklyInput[day]?.trim();
    if (!input) return;
    const dayTasks = weeklyTasks[day] || [];
    const updated = { ...planner, weekly: { ...weeklyTasks, [day]: [...dayTasks, { text: input, done: false }] } };
    dispatch({ type: 'UPDATE_PLANNER', payload: updated });
    setWeeklyInput({ ...weeklyInput, [day]: '' });
  };

  const toggleWeeklyTask = (day, idx) => {
    const tasks = [...(weeklyTasks[day] || [])];
    tasks[idx] = { ...tasks[idx], done: !tasks[idx].done };
    const updated = { ...planner, weekly: { ...weeklyTasks, [day]: tasks } };
    dispatch({ type: 'UPDATE_PLANNER', payload: updated });
  };

  const deleteWeeklyTask = (day, idx) => {
    const tasks = (weeklyTasks[day] || []).filter((_, i) => i !== idx);
    const updated = { ...planner, weekly: { ...weeklyTasks, [day]: tasks } };
    dispatch({ type: 'UPDATE_PLANNER', payload: updated });
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Study Planner</h2>
        <p>Organize your daily and weekly study schedule</p>
      </div>

      <div className="tabs" style={{ maxWidth: 300 }}>
        <button className={`tab ${view === 'daily' ? 'active' : ''}`} onClick={() => setView('daily')}>Daily</button>
        <button className={`tab ${view === 'weekly' ? 'active' : ''}`} onClick={() => setView('weekly')}>Weekly</button>
      </div>

      {view === 'daily' && (
        <div className="card">
          <div className="card-header">
            <h3><CalendarDays size={16} style={{ marginRight: 6 }} /> Today — {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</h3>
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addDailyTask()}
              placeholder="Add a task..."
              style={{ flex: 1 }}
            />
            <button className="btn btn-primary" onClick={addDailyTask}><Plus size={16} /> Add</button>
          </div>
          {dailyTasks.length === 0 ? (
            <div className="empty-state"><p>No tasks yet. Add your first task above.</p></div>
          ) : (
            dailyTasks.map((task, i) => (
              <div key={i} className="checkbox-item" style={{ borderBottom: '1px solid var(--border)' }}>
                <input type="checkbox" checked={task.done} onChange={() => toggleDailyTask(i)} />
                <div className="checkbox-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: 1 }}>
                  <span className={`checkbox-label ${task.done ? 'completed' : ''}`}>{task.text}</span>
                  <button className="btn-icon" onClick={() => deleteDailyTask(i)} style={{ color: 'var(--danger)', opacity: 0.6 }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
          {dailyTasks.length > 0 && (
            <div style={{ marginTop: 12, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {dailyTasks.filter((t) => t.done).length}/{dailyTasks.length} completed
            </div>
          )}
        </div>
      )}

      {view === 'weekly' && (
        <div>
          {DAYS.map((day) => {
            const tasks = weeklyTasks[day] || [];
            return (
              <div key={day} className="card" style={{ marginBottom: 12 }}>
                <div className="card-header">
                  <h3 style={{ fontSize: '0.95rem' }}>{day}</h3>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {tasks.filter((t) => t.done).length}/{tasks.length}
                  </span>
                </div>
                {tasks.map((task, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
                    <input type="checkbox" checked={task.done} onChange={() => toggleWeeklyTask(day, i)}
                      style={{ appearance: 'none', width: 18, height: 18, border: '2px solid var(--border-light)', borderRadius: 4, cursor: 'pointer', flexShrink: 0, background: task.done ? 'var(--accent)' : 'transparent', position: 'relative' }}
                    />
                    <span style={{ flex: 1, fontSize: '0.88rem', textDecoration: task.done ? 'line-through' : 'none', color: task.done ? 'var(--text-muted)' : 'var(--text-primary)' }}>{task.text}</span>
                    <button className="btn-icon" onClick={() => deleteWeeklyTask(day, i)} style={{ color: 'var(--danger)', opacity: 0.5 }}><Trash2 size={13} /></button>
                  </div>
                ))}
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <input
                    value={weeklyInput[day] || ''}
                    onChange={(e) => setWeeklyInput({ ...weeklyInput, [day]: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && addWeeklyTask(day)}
                    placeholder="Add topic..."
                    style={{ flex: 1, padding: '7px 10px', fontSize: '0.82rem' }}
                  />
                  <button className="btn btn-primary btn-sm" onClick={() => addWeeklyTask(day)}><Plus size={14} /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
