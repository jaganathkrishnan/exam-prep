import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { getTodayKey, getDaysDiff } from '../../utils/storage';
import ProgressRing from '../../components/ProgressRing';
import PomodoroTimer from '../../components/PomodoroTimer';
import { Flame, Clock, Target, BookOpen, TrendingUp, Calendar } from 'lucide-react';

const SUBJECTS = ['Quantitative Aptitude', 'Reasoning Ability', 'English Language', 'General Awareness', 'ESI', 'FM'];

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const todayKey = getTodayKey();
  const todayLog = state.studyLog[todayKey] || { hours: 0, subjects: [] };
  const [hours, setHours] = useState(todayLog.hours || '');
  const [selSubjects, setSelSubjects] = useState(todayLog.subjects || []);

  // Calculate syllabus progress per subject
  const progress = useMemo(() => {
    const calc = (sections) => {
      const result = {};
      sections.forEach((sec) => {
        const total = sec.topics.length;
        const done = sec.topics.filter((t) => t.completed).length;
        result[sec.name] = total > 0 ? Math.round((done / total) * 100) : 0;
      });
      return result;
    };
    const sbi = calc(state.syllabus.sbiPo.sections);
    const rbi1 = calc(state.syllabus.rbiPhase1.sections);
    const rbi2 = calc(state.syllabus.rbiPhase2.sections);
    return {
      'Quantitative Aptitude': Math.round(((sbi['Quantitative Aptitude'] || 0) + (rbi1['Quantitative Aptitude'] || 0)) / 2),
      'Reasoning Ability': Math.round(((sbi['Reasoning Ability'] || 0) + (rbi1['Reasoning Ability'] || 0)) / 2),
      'English Language': Math.round(((sbi['English Language'] || 0) + (rbi1['English Language'] || 0)) / 2),
      'General Awareness': Math.round(((sbi['General Awareness'] || 0) + (rbi1['General Awareness'] || 0)) / 2),
      'ESI': rbi2['Economic & Social Issues (ESI)'] || 0,
      'FM': rbi2['Finance & Management (FM)'] || 0,
    };
  }, [state.syllabus]);

  // Weekly hours
  const weeklyHours = useMemo(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const days = [];
    const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - dayOfWeek + i);
      const key = d.toISOString().split('T')[0];
      days.push({ label: labels[i], hours: state.studyLog[key]?.hours || 0 });
    }
    return days;
  }, [state.studyLog]);

  const weekTotal = weeklyHours.reduce((s, d) => s + d.hours, 0);
  const maxHour = Math.max(...weeklyHours.map((d) => d.hours), 1);

  const logStudy = () => {
    const h = parseFloat(hours) || 0;
    if (h <= 0) return;
    dispatch({
      type: 'LOG_STUDY',
      payload: { date: todayKey, data: { hours: h, subjects: selSubjects } },
    });
  };

  const toggleSubject = (sub) => {
    setSelSubjects((prev) => (prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]));
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Track your daily progress and stay consistent</p>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon streak-flame"><Flame size={20} /></div>
          <div className="stat-info">
            <div className="stat-label">Current Streak</div>
            <div className="stat-value">{state.streak.count} <span style={{ fontSize: '0.9rem', fontWeight: 400 }}>days</span></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(52,211,153,0.15)', color: 'var(--success)' }}>
            <Clock size={20} />
          </div>
          <div className="stat-info">
            <div className="stat-label">Today's Hours</div>
            <div className="stat-value">{todayLog.hours || 0}h</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(96,165,250,0.15)', color: 'var(--info)' }}>
            <Target size={20} />
          </div>
          <div className="stat-info">
            <div className="stat-label">Weekly Target</div>
            <div className="stat-value">{weekTotal}<span style={{ fontSize: '0.85rem', fontWeight: 400 }}>/{state.weeklyTarget}h</span></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(251,191,36,0.15)', color: 'var(--warning)' }}>
            <TrendingUp size={20} />
          </div>
          <div className="stat-info">
            <div className="stat-label">Mock Tests</div>
            <div className="stat-value">{state.mockTests.length}</div>
          </div>
        </div>
      </div>

      {/* Countdown + Pomodoro Row */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="countdown">
            <div className="countdown-exam">📝 SBI PO Exam</div>
            <div className="countdown-value">{getDaysDiff(state.examDates.sbiPo)}</div>
            <div className="countdown-label">days remaining</div>
          </div>
        </div>
        <div className="card">
          <div className="countdown">
            <div className="countdown-exam">🏛️ RBI Grade B Exam</div>
            <div className="countdown-value">{getDaysDiff(state.examDates.rbiGradeB)}</div>
            <div className="countdown-label">days remaining</div>
          </div>
        </div>
        <div className="card">
          <PomodoroTimer />
        </div>
      </div>

      {/* Daily Log + Weekly Chart */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-header">
            <h3><BookOpen size={16} style={{ marginRight: 6 }} /> Log Today's Study</h3>
          </div>
          <div className="form-group">
            <label>Hours Studied</label>
            <input type="number" min="0" max="24" step="0.5" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="e.g. 4" />
          </div>
          <div className="form-group">
            <label>Subjects Covered</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {SUBJECTS.map((sub) => (
                <button key={sub} className={`tag ${selSubjects.includes(sub) ? '' : 'tag-danger'}`} onClick={() => toggleSubject(sub)}
                  style={selSubjects.includes(sub) ? {} : { background: 'var(--bg-hover)', color: 'var(--text-muted)' }}>
                  {sub}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" onClick={logStudy} style={{ width: '100%', justifyContent: 'center' }}>
            Save Today's Progress
          </button>
        </div>

        <div className="card">
          <div className="card-header">
            <h3><Calendar size={16} style={{ marginRight: 6 }} /> This Week</h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{weekTotal}h / {state.weeklyTarget}h</span>
          </div>
          <div className="weekly-bar">
            {weeklyHours.map((d, i) => (
              <div key={i} className="weekly-bar-item">
                <div className="weekly-bar-value">{d.hours > 0 ? `${d.hours}h` : ''}</div>
                <div className="weekly-bar-fill" style={{ height: `${(d.hours / maxHour) * 90}px` }} />
                <div className="weekly-bar-label">{d.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <div className="progress-track" style={{ height: 10 }}>
              <div className="progress-fill" style={{ width: `${Math.min(100, (weekTotal / state.weeklyTarget) * 100)}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Subject Progress */}
      <div className="card">
        <div className="card-header">
          <h3>Subject-wise Progress</h3>
        </div>
        <div className="grid-3" style={{ gap: 24 }}>
          {Object.entries(progress).map(([name, pct]) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <ProgressRing value={pct} size={64} strokeWidth={5} />
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Syllabus done</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
