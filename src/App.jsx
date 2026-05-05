import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import Syllabus from './pages/Syllabus/Syllabus';
import Planner from './pages/Planner/Planner';
import MockTests from './pages/MockTests/MockTests';
import ExamInfo from './pages/ExamInfo/ExamInfo';
import CurrentAffairs from './pages/CurrentAffairs/CurrentAffairs';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/syllabus" element={<Syllabus />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/mock-tests" element={<MockTests />} />
            <Route path="/exam-info" element={<ExamInfo />} />
            <Route path="/current-affairs" element={<CurrentAffairs />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
