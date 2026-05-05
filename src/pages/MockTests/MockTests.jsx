import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler } from 'chart.js';
import { Plus, Trash2, TrendingUp, AlertTriangle } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

export default function MockTests() {
  const { state, dispatch } = useApp();
  const [form, setForm] = useState({ name: '', date: '', score: '', maxScore: '', accuracy: '', weakAreas: '' });

  const addTest = () => {
    if (!form.name || !form.score) return;
    dispatch({
      type: 'ADD_MOCK_TEST',
      payload: {
        ...form,
        score: parseFloat(form.score),
        maxScore: parseFloat(form.maxScore) || 100,
        accuracy: parseFloat(form.accuracy) || 0,
        date: form.date || new Date().toISOString().split('T')[0],
        weakAreas: form.weakAreas.split(',').map((s) => s.trim()).filter(Boolean),
      },
    });
    setForm({ name: '', date: '', score: '', maxScore: '', accuracy: '', weakAreas: '' });
  };

  // Weak topics frequency
  const weakTopics = useMemo(() => {
    const freq = {};
    state.mockTests.forEach((t) => {
      (t.weakAreas || []).forEach((area) => {
        freq[area] = (freq[area] || 0) + 1;
      });
    });
    return Object.entries(freq).sort((a, b) => b[1] - a[1]);
  }, [state.mockTests]);

  // Chart data
  const chartData = {
    labels: state.mockTests.map((t) => t.name),
    datasets: [
      {
        label: 'Score %',
        data: state.mockTests.map((t) => ((t.score / (t.maxScore || 100)) * 100).toFixed(1)),
        borderColor: '#7c5cfc',
        backgroundColor: 'rgba(124,92,252,0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: '#7c5cfc',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { mode: 'index' } },
    scales: {
      y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9898b0' } },
      x: { grid: { display: false }, ticks: { color: '#9898b0', maxRotation: 45 } },
    },
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Mock Test Tracker</h2>
        <p>Track your test performance and identify weak areas</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Add Test Form */}
        <div className="card">
          <div className="card-header"><h3><Plus size={16} style={{ marginRight: 6 }} /> Add Mock Test</h3></div>
          <div className="form-group">
            <label>Test Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. SBI PO Prelims Mock 1" />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Score</label>
              <input type="number" value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} placeholder="e.g. 72" />
            </div>
            <div className="form-group">
              <label>Max Score</label>
              <input type="number" value={form.maxScore} onChange={(e) => setForm({ ...form, maxScore: e.target.value })} placeholder="e.g. 100" />
            </div>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Accuracy %</label>
              <input type="number" value={form.accuracy} onChange={(e) => setForm({ ...form, accuracy: e.target.value })} placeholder="e.g. 85" />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Weak Areas (comma-separated)</label>
            <input value={form.weakAreas} onChange={(e) => setForm({ ...form, weakAreas: e.target.value })} placeholder="e.g. DI, Puzzles, Para Jumbles" />
          </div>
          <button className="btn btn-primary" onClick={addTest} style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={16} /> Save Test
          </button>
        </div>

        {/* Weak Areas */}
        <div className="card">
          <div className="card-header"><h3><AlertTriangle size={16} style={{ marginRight: 6 }} /> Weak Topics</h3></div>
          {weakTopics.length === 0 ? (
            <div className="empty-state"><p>Weak areas will appear here from your mock tests</p></div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {weakTopics.map(([topic, count]) => (
                <span key={topic} className="tag tag-danger" style={{ fontSize: '0.82rem', padding: '6px 12px' }}>
                  {topic} ({count})
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      {state.mockTests.length > 1 && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header"><h3><TrendingUp size={16} style={{ marginRight: 6 }} /> Performance Trend</h3></div>
          <Line data={chartData} options={chartOptions} />
        </div>
      )}

      {/* Test History Table */}
      {state.mockTests.length > 0 && (
        <div className="card">
          <div className="card-header"><h3>Test History</h3></div>
          <div style={{ overflowX: 'auto' }}>
            <table className="test-table">
              <thead>
                <tr><th>Test</th><th>Date</th><th>Score</th><th>Accuracy</th><th>Weak Areas</th><th></th></tr>
              </thead>
              <tbody>
                {state.mockTests.map((test, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500 }}>{test.name}</td>
                    <td>{test.date}</td>
                    <td>{test.score}/{test.maxScore}</td>
                    <td>{test.accuracy}%</td>
                    <td>{(test.weakAreas || []).map((w) => <span key={w} className="tag tag-danger" style={{ marginRight: 4, marginBottom: 2 }}>{w}</span>)}</td>
                    <td><button className="btn-icon" onClick={() => dispatch({ type: 'DELETE_MOCK_TEST', payload: i })} style={{ color: 'var(--danger)' }}><Trash2 size={14} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
