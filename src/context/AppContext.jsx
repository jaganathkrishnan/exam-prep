import { createContext, useContext, useReducer, useEffect } from 'react';
import { storage, getTodayKey } from '../utils/storage';
import { createSyllabusData } from '../data/syllabusData';

const AppContext = createContext();

// Get current week's Monday as key
function getWeekKey() {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1); // Monday
  const monday = new Date(now.setDate(diff));
  return monday.toISOString().split('T')[0];
}

const initialState = {
  theme: storage.get('theme', 'dark'),
  syllabus: storage.get('syllabus', createSyllabusData()),
  studyLog: storage.get('studyLog', {}),
  weeklyTarget: storage.get('weeklyTarget', 40),
  streak: storage.get('streak', { count: 0, lastDate: null }),
  planner: storage.get('planner', { daily: {}, weekly: {} }),
  mockTests: storage.get('mockTests', []),
  currentAffairs: storage.get('currentAffairs', []),
  habits: storage.get('habits', {}),
  examDates: storage.get('examDates', {
    sbiPo: '2026-08-01',
    rbiGradeB: '2026-06-13',
  }),
  pomodoroSettings: storage.get('pomodoroSettings', { work: 25, break: 5 }),
  // Track which day/week the planner is for, so we can auto-reset
  _plannerDay: storage.get('_plannerDay', null),
  _plannerWeek: storage.get('_plannerWeek', null),
};

// Auto-reset daily planner if it's a new day
(function autoResetPlanner() {
  const today = getTodayKey();
  const currentWeek = getWeekKey();

  // Reset daily tasks if day changed
  if (initialState._plannerDay && initialState._plannerDay !== today) {
    // Clear yesterday's daily tasks
    const newDaily = {};
    // Only keep today's tasks if any
    if (initialState.planner.daily?.[today]) {
      newDaily[today] = initialState.planner.daily[today];
    }
    initialState.planner = { ...initialState.planner, daily: newDaily };
    storage.set('planner', initialState.planner);
  }
  initialState._plannerDay = today;
  storage.set('_plannerDay', today);

  // Reset weekly tasks if week changed
  if (initialState._plannerWeek && initialState._plannerWeek !== currentWeek) {
    initialState.planner = { ...initialState.planner, weekly: {} };
    storage.set('planner', initialState.planner);
  }
  initialState._plannerWeek = currentWeek;
  storage.set('_plannerWeek', currentWeek);
})();

function appReducer(state, action) {
  let newState;
  switch (action.type) {
    case 'SET_THEME':
      newState = { ...state, theme: action.payload };
      storage.set('theme', action.payload);
      return newState;

    case 'UPDATE_SYLLABUS':
      newState = { ...state, syllabus: action.payload };
      storage.set('syllabus', action.payload);
      return newState;

    case 'LOG_STUDY': {
      const newLog = { ...state.studyLog, [action.payload.date]: action.payload.data };
      const today = getTodayKey();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = yesterday.toISOString().split('T')[0];

      let newStreak = { ...state.streak };
      if (action.payload.date === today) {
        if (state.streak.lastDate === yesterdayKey || state.streak.lastDate === today) {
          newStreak = { count: state.streak.lastDate === today ? state.streak.count : state.streak.count + 1, lastDate: today };
        } else {
          newStreak = { count: 1, lastDate: today };
        }
      }

      storage.set('studyLog', newLog);
      storage.set('streak', newStreak);
      return { ...state, studyLog: newLog, streak: newStreak };
    }

    case 'SET_WEEKLY_TARGET':
      storage.set('weeklyTarget', action.payload);
      return { ...state, weeklyTarget: action.payload };

    case 'UPDATE_PLANNER':
      storage.set('planner', action.payload);
      return { ...state, planner: action.payload };

    case 'ADD_MOCK_TEST': {
      const newTests = [...state.mockTests, action.payload];
      storage.set('mockTests', newTests);
      return { ...state, mockTests: newTests };
    }

    case 'DELETE_MOCK_TEST': {
      const filtered = state.mockTests.filter((_, i) => i !== action.payload);
      storage.set('mockTests', filtered);
      return { ...state, mockTests: filtered };
    }

    case 'ADD_CURRENT_AFFAIR': {
      const newAffairs = [action.payload, ...state.currentAffairs];
      storage.set('currentAffairs', newAffairs);
      return { ...state, currentAffairs: newAffairs };
    }

    case 'DELETE_CURRENT_AFFAIR': {
      const filteredAffairs = state.currentAffairs.filter((a) => a.id !== action.payload);
      storage.set('currentAffairs', filteredAffairs);
      return { ...state, currentAffairs: filteredAffairs };
    }

    case 'UPDATE_HABITS':
      storage.set('habits', action.payload);
      return { ...state, habits: action.payload };

    case 'SET_EXAM_DATES':
      storage.set('examDates', action.payload);
      return { ...state, examDates: action.payload };

    case 'IMPORT_DATA':
      return { ...initialState, ...action.payload, theme: state.theme };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
