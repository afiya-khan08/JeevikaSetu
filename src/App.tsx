import { useState } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import VoiceAssessmentPage from './pages/VoiceAssessmentPage';
import ProfilePage from './pages/ProfilePage';
import SkillGapPage from './pages/SkillGapPage';
import PathwaysPage from './pages/PathwaysPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import RoadmapPage from './pages/RoadmapPage';
import AdminDashboard from './pages/AdminDashboard';

export type View =
  | 'home'
  | 'login'
  | 'voice'
  | 'profile'
  | 'skillgap'
  | 'pathways'
  | 'opportunities'
  | 'roadmap'
  | 'admin';

export interface AuthState {
  isLoggedIn: boolean;
  userType: 'citizen' | 'admin' | null;
  userName: string;
}

export default function App() {
  const [view, setView] = useState<View>('home');
  const [lang, setLang] = useState(() => localStorage.getItem('pmajay_lang') || 'EN');

  function handleSetLang(l: string) {
    setLang(l);
    localStorage.setItem('pmajay_lang', l);
  }
  const [auth, setAuth] = useState<AuthState>({
    isLoggedIn: false,
    userType: null,
    userName: '',
  });
  const [selectedPathwayId, setSelectedPathwayId] = useState<number | null>(null);
  const [appliedOpps, setAppliedOpps] = useState<Set<number>>(new Set());

  const navigate = (v: View) => {
    if (v === 'voice' && !auth.isLoggedIn) {
      setView('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setView(v);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const login = (userType: 'citizen' | 'admin', userName: string) => {
    setAuth({ isLoggedIn: true, userType, userName });
    setView(userType === 'admin' ? 'admin' : 'voice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logout = () => {
    setAuth({ isLoggedIn: false, userType: null, userName: '' });
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function toggleApply(id: number) {
    setAppliedOpps(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <Header
        view={view}
        navigate={navigate}
        lang={lang}
        setLang={handleSetLang}
        auth={auth}
        logout={logout}
      />
      <main>
        {view === 'home' && <HomePage navigate={navigate} lang={lang} />}
        {view === 'login' && <LoginPage login={login} navigate={navigate} lang={lang} />}
        {view === 'voice' && <VoiceAssessmentPage navigate={navigate} lang={lang} setLang={setLang} />}
        {view === 'profile' && <ProfilePage navigate={navigate} lang={lang} />}
        {view === 'skillgap' && <SkillGapPage navigate={navigate} lang={lang} />}
        {view === 'pathways' && (
          <PathwaysPage navigate={navigate} lang={lang} setSelectedPathwayId={setSelectedPathwayId} />
        )}
        {view === 'opportunities' && (
          <OpportunitiesPage navigate={navigate} lang={lang} appliedOpps={appliedOpps} toggleApply={toggleApply} />
        )}
        {view === 'roadmap' && (
          <RoadmapPage navigate={navigate} lang={lang} selectedPathwayId={selectedPathwayId} />
        )}
        {view === 'admin' && <AdminDashboard navigate={navigate} lang={lang} />}
      </main>
    </div>
  );
}
