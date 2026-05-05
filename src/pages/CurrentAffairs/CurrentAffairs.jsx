import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Trash2, Calendar, ChevronLeft, ChevronRight, Search } from 'lucide-react';

const CATEGORIES = ['All', 'Banking', 'Economy', 'National', 'International', 'Appointments', 'Awards', 'Sports', 'Science & Tech', 'Schemes', 'Other'];

export default function CurrentAffairs() {
  const { state, dispatch } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [form, setForm] = useState({ title: '', content: '', category: 'Other', date: selectedDate });

  // All current affairs entries stored as array
  const affairs = state.currentAffairs || [];

  // Get entries for selected date
  const entriesForDate = useMemo(() => {
    return affairs.filter((a) => a.date === selectedDate);
  }, [affairs, selectedDate]);

  // Get all unique dates that have entries
  const datesWithEntries = useMemo(() => {
    const dates = [...new Set(affairs.map((a) => a.date))].sort().reverse();
    return dates;
  }, [affairs]);

  // Filtered entries (search + category)
  const filteredEntries = useMemo(() => {
    return entriesForDate.filter((entry) => {
      const matchSearch = !search || entry.title.toLowerCase().includes(search.toLowerCase()) || entry.content.toLowerCase().includes(search.toLowerCase());
      const matchCat = filterCat === 'All' || entry.category === filterCat;
      return matchSearch && matchCat;
    });
  }, [entriesForDate, search, filterCat]);

  const handleSave = () => {
    if (!form.title.trim()) return;
    const newEntry = { ...form, id: Date.now(), createdAt: new Date().toISOString() };
    dispatch({ type: 'ADD_CURRENT_AFFAIR', payload: newEntry });
    setForm({ title: '', content: '', category: 'Other', date: form.date });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_CURRENT_AFFAIR', payload: id });
  };

  // Navigate dates
  const changeDate = (offset) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + offset);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const formatDisplayDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2>Current Affairs</h2>
          <p>Track daily current affairs for exam preparation</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setForm({ title: '', content: '', category: 'Other', date: selectedDate }); }}>
          {showForm ? '✕ Cancel' : <><Plus size={16} /> Add Entry</>}
        </button>
      </div>

      {/* Add Entry Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header"><h3>New Current Affair Entry</h3></div>
          <div className="grid-2">
            <div className="form-group">
              <label>Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. RBI Monetary Policy Update" />
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Details</label>
            <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Write the details here..." rows={4} />
          </div>
          <button className="btn btn-primary" onClick={handleSave} style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={16} /> Save Entry
          </button>
        </div>
      )}

      {/* Date Navigator */}
      <div className="card" style={{ marginBottom: 20, padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => changeDate(-1)}>
            <ChevronLeft size={16} /> Prev Day
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
              <Calendar size={18} style={{ color: 'var(--accent)' }} />
              <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 600, textAlign: 'center', cursor: 'pointer' }} />
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
              {formatDisplayDate(selectedDate)}
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => changeDate(1)}>
            Next Day <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Search + Filter */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 200, marginBottom: 0 }}>
          <Search />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search entries..." />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
        {CATEGORIES.map((c) => (
          <button key={c} className="tag" onClick={() => setFilterCat(c)}
            style={filterCat === c ? { background: 'var(--accent)', color: 'white' } : { background: 'var(--bg-hover)', color: 'var(--text-muted)', cursor: 'pointer' }}>
            {c}
          </button>
        ))}
      </div>

      {/* Entries for selected date */}
      {filteredEntries.length === 0 ? (
        <div className="empty-state">
          <Calendar size={48} />
          <p>No current affairs entries for this date.</p>
          <p style={{ fontSize: '0.82rem', marginTop: 4 }}>Click "Add Entry" to start adding.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filteredEntries.map((entry) => (
            <div key={entry.id} className="card" style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 6 }}>{entry.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{entry.content}</p>
                </div>
                <button className="btn-icon" onClick={() => handleDelete(entry.id)} style={{ color: 'var(--danger)', opacity: 0.6, flexShrink: 0 }}>
                  <Trash2 size={14} />
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
                <span className="tag">{entry.category}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Dates with entries sidebar */}
      {datesWithEntries.length > 0 && (
        <div className="card" style={{ marginTop: 24 }}>
          <div className="card-header"><h3>📅 Dates with Entries</h3></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {datesWithEntries.map((d) => (
              <button key={d} className="tag" onClick={() => setSelectedDate(d)}
                style={selectedDate === d
                  ? { background: 'var(--accent)', color: 'white', cursor: 'pointer', padding: '6px 12px' }
                  : { background: 'var(--bg-hover)', color: 'var(--text-secondary)', cursor: 'pointer', padding: '6px 12px' }}>
                {new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                <span style={{ marginLeft: 4, opacity: 0.7 }}>
                  ({(state.currentAffairs || []).filter((a) => a.date === d).length})
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
