import { useState } from 'react';
import { Landmark, BookOpen } from 'lucide-react';

export default function ExamInfo() {
  const [activeTab, setActiveTab] = useState('sbi');

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Exam Information</h2>
        <p>Quick reference for exam patterns and syllabus</p>
      </div>

      <div className="tabs" style={{ maxWidth: 400 }}>
        <button className={`tab ${activeTab === 'sbi' ? 'active' : ''}`} onClick={() => setActiveTab('sbi')}>SBI PO</button>
        <button className={`tab ${activeTab === 'rbi' ? 'active' : ''}`} onClick={() => setActiveTab('rbi')}>RBI Grade B</button>
      </div>

      {activeTab === 'sbi' && (
        <div>
          <div className="card exam-section">
            <h3><BookOpen size={18} /> SBI PO — Overview</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Conducting Body</td><td>State Bank of India (SBI)</td></tr>
                <tr><td>Exam Stages</td><td>Prelims → Mains → Interview</td></tr>
                <tr><td>Selection Process</td><td>Prelims (screening) + Mains (merit) + Interview (final)</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card exam-section">
            <h3>📝 Prelims</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Total Marks</td><td>100</td></tr>
                <tr><td>Duration</td><td>1 Hour (20 min per section)</td></tr>
                <tr><td>Sections</td><td>
                  <div>• English Language — 30 questions (30 marks)</div>
                  <div>• Quantitative Aptitude — 35 questions (35 marks)</div>
                  <div>• Reasoning Ability — 35 questions (35 marks)</div>
                </td></tr>
                <tr><td>Negative Marking</td><td>0.25 marks per wrong answer</td></tr>
                <tr><td>Nature</td><td>Qualifying + shortlisting for Mains</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card exam-section">
            <h3>📋 Mains</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Total Marks</td><td>200 (Objective) + 50 (Descriptive)</td></tr>
                <tr><td>Duration</td><td>3 Hours + 30 min (Descriptive)</td></tr>
                <tr><td>Objective Sections</td><td>
                  <div>• Reasoning & Computer Aptitude — 45 Q (60 marks)</div>
                  <div>• Data Analysis & Interpretation — 35 Q (60 marks)</div>
                  <div>• General/Economy/Banking Awareness — 40 Q (40 marks)</div>
                  <div>• English Language — 35 Q (40 marks)</div>
                </td></tr>
                <tr><td>Descriptive</td><td>Letter Writing (20 marks) + Essay (30 marks)</td></tr>
                <tr><td>Negative Marking</td><td>0.25 marks per wrong answer</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card exam-section">
            <h3>🤝 Interview</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Total Marks</td><td>50</td></tr>
                <tr><td>Final Merit</td><td>Mains (80%) + Interview (20%)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'rbi' && (
        <div>
          <div className="card exam-section">
            <h3><Landmark size={18} /> RBI Grade B — Overview</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Conducting Body</td><td>Reserve Bank of India (RBI)</td></tr>
                <tr><td>Exam Stages</td><td>Phase 1 → Phase 2 → Interview</td></tr>
                <tr><td>Selection Process</td><td>Phase 1 (screening) + Phase 2 (merit) + Interview (final)</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card exam-section">
            <h3>📝 Phase 1</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Total Marks</td><td>200</td></tr>
                <tr><td>Duration</td><td>2 Hours (Composite)</td></tr>
                <tr><td>Sections</td><td>
                  <div>• General Awareness — 80 marks</div>
                  <div>• Quantitative Aptitude — 30 marks</div>
                  <div>• English Language — 30 marks</div>
                  <div>• Reasoning Ability — 60 marks</div>
                </td></tr>
                <tr><td>Negative Marking</td><td>0.25 marks per wrong answer</td></tr>
                <tr><td>Nature</td><td>Qualifying for Phase 2</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card exam-section">
            <h3>📋 Phase 2</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Total Marks</td><td>300</td></tr>
                <tr><td>Duration</td><td>3 Hours (3 papers × 1 hour each)</td></tr>
                <tr><td>Papers</td><td>
                  <div>• Paper 1: Economic & Social Issues (ESI) — 100 marks</div>
                  <div>• Paper 2: Finance & Management (FM) — 100 marks</div>
                  <div>• Paper 3: English (Descriptive) — 100 marks</div>
                </td></tr>
                <tr><td>Paper Type</td><td>Papers 1 & 2: Objective | Paper 3: Descriptive</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card exam-section">
            <h3>📚 ESI Syllabus Breakdown</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Growth & Development</td><td>GDP, GNP, NNP, economic indicators, growth models, development policies</td></tr>
                <tr><td>Poverty & Inequality</td><td>Poverty lines, measurement, inequality indices, government schemes</td></tr>
                <tr><td>Globalization</td><td>WTO, trade policies, FDI, balance of payments, exchange rates</td></tr>
                <tr><td>Sustainable Development</td><td>SDGs, climate change, environmental policies, green economy</td></tr>
                <tr><td>Social Structure</td><td>Demographics, social issues, education, health, urbanization</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card exam-section">
            <h3>📊 Finance & Management Breakdown</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Financial System</td><td>Banking structure, RBI functions, monetary policy, NBFCs</td></tr>
                <tr><td>Financial Markets</td><td>Money market, capital market, forex market, derivatives, SEBI</td></tr>
                <tr><td>Financial Institutions</td><td>Commercial banks, development banks, insurance, mutual funds, pension</td></tr>
                <tr><td>Risk Management</td><td>Types of risk, Basel norms, ALM, credit risk, market risk</td></tr>
                <tr><td>Basics of Accounting</td><td>Financial statements, ratios, journal entries, P&L, balance sheet</td></tr>
              </tbody>
            </table>
          </div>

          <div className="card exam-section">
            <h3>🤝 Interview</h3>
            <table className="info-table">
              <tbody>
                <tr><td>Total Marks</td><td>75</td></tr>
                <tr><td>Final Merit</td><td>Phase 2 marks + Interview marks</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
