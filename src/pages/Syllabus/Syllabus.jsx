import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { ChevronDown, ChevronRight, MessageSquare } from 'lucide-react';

export default function Syllabus() {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState('sbiPo');
  const [expandedNotes, setExpandedNotes] = useState({});

  const tabs = [
    { key: 'sbiPo', label: 'SBI PO' },
    { key: 'rbiPhase1', label: 'RBI Grade B — Phase 1' },
    { key: 'rbiPhase2', label: 'RBI Grade B — Phase 2' },
  ];

  const currentExam = state.syllabus[activeTab];

  const overallProgress = useMemo(() => {
    let total = 0, done = 0;
    currentExam.sections.forEach((sec) => {
      total += sec.topics.length;
      done += sec.topics.filter((t) => t.completed).length;
    });
    return total > 0 ? Math.round((done / total) * 100) : 0;
  }, [currentExam]);

  const toggleTopic = (sectionIdx, topicIdx) => {
    const newSyllabus = JSON.parse(JSON.stringify(state.syllabus));
    const topic = newSyllabus[activeTab].sections[sectionIdx].topics[topicIdx];
    topic.completed = !topic.completed;
    dispatch({ type: 'UPDATE_SYLLABUS', payload: newSyllabus });
  };

  const updateNotes = (sectionIdx, topicIdx, notes) => {
    const newSyllabus = JSON.parse(JSON.stringify(state.syllabus));
    newSyllabus[activeTab].sections[sectionIdx].topics[topicIdx].notes = notes;
    dispatch({ type: 'UPDATE_SYLLABUS', payload: newSyllabus });
  };

  const toggleNotes = (id) => {
    setExpandedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getSectionProgress = (section) => {
    const total = section.topics.length;
    const done = section.topics.filter((t) => t.completed).length;
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Syllabus Tracker</h2>
        <p>Track your topic-wise preparation progress</p>
      </div>

      <div className="tabs">
        {tabs.map((tab) => (
          <button key={tab.key} className={`tab ${activeTab === tab.key ? 'active' : ''}`} onClick={() => setActiveTab(tab.key)}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overall progress */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{currentExam.label}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 2 }}>Overall Progress</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent)' }}>{overallProgress}%</div>
          </div>
        </div>
        <div className="progress-track" style={{ marginTop: 12, height: 10 }}>
          <div className="progress-fill" style={{ width: `${overallProgress}%` }} />
        </div>
      </div>

      {/* Sections */}
      {currentExam.sections.map((section, sIdx) => {
        const secProg = getSectionProgress(section);
        return (
          <div key={section.id} className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {section.name}
              </h3>
              <span className="tag">{secProg}% complete</span>
            </div>
            <div className="progress-track" style={{ marginBottom: 16, height: 6 }}>
              <div className="progress-fill" style={{ width: `${secProg}%` }} />
            </div>

            {section.topics.map((topic, tIdx) => (
              <div key={topic.id} className="checkbox-item">
                <input
                  type="checkbox"
                  checked={topic.completed}
                  onChange={() => toggleTopic(sIdx, tIdx)}
                  id={topic.id}
                />
                <div className="checkbox-content">
                  <label htmlFor={topic.id} className={`checkbox-label ${topic.completed ? 'completed' : ''}`}>
                    {topic.name}
                  </label>
                  <button className="notes-toggle" onClick={() => toggleNotes(topic.id)}>
                    <MessageSquare size={12} />
                    {expandedNotes[topic.id] ? 'Hide notes' : topic.notes ? 'View notes' : 'Add notes'}
                    {expandedNotes[topic.id] ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                  </button>
                  {expandedNotes[topic.id] && (
                    <textarea
                      className="checkbox-notes"
                      placeholder="Write your notes here..."
                      value={topic.notes}
                      onChange={(e) => updateNotes(sIdx, tIdx, e.target.value)}
                      rows={2}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
