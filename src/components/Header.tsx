import { useState } from 'react';
import type { View, AuthState } from '../App';
import { t } from '../i18n';

const LANGS = [
  { code: 'EN', label: 'English' },
  { code: 'हिं', label: 'हिन्दी (Hindi)' },
  { code: 'বাং', label: 'বাংলা (Bengali)' },
  { code: 'తె', label: 'తెలుగు (Telugu)' },
  { code: 'ਪੰ', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'मर', label: 'मराठी (Marathi)' },
  { code: 'ગુ', label: 'ગુજરાતી (Gujarati)' },
  { code: 'ಕ', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'த', label: 'தமிழ் (Tamil)' },
  { code: 'മ', label: 'മലയാളം (Malayalam)' },
  { code: 'ଓ', label: 'ଓଡ଼ିଆ (Odia)' },
  { code: 'অস', label: 'অসমীয়া (Assamese)' },
];

const PROFILE_MENU = [
  { label: 'My Profile', view: 'profile' as View },
  { label: 'Skill Gap Analysis', view: 'skillgap' as View },
  { label: 'Recommended Pathway', view: 'pathways' as View },
  { label: 'Local Opportunities', view: 'opportunities' as View },
  { label: 'Saved Roadmap', view: 'roadmap' as View },
];

interface Props {
  view: View;
  navigate: (v: View) => void;
  lang: string;
  setLang: (l: string) => void;
  auth: AuthState;
  logout: () => void;
}

export default function Header({ view, navigate, lang, setLang, auth, logout }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  type NavLink = { label: string; view: View | null; scrollId?: string };
  const navLinks: NavLink[] = [
    { label: t('nav_home', lang), view: 'home' },
    { label: t('nav_how_it_works', lang), view: 'home', scrollId: 'how-it-works' },
    { label: t('nav_opportunities', lang), view: 'opportunities' },
    { label: t('nav_about', lang), view: null },
  ];

  function handleNavClick(link: NavLink) {
    if (link.scrollId) {
      if (view !== 'home') {
        navigate('home');
        setTimeout(() => {
          document.getElementById(link.scrollId!)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        document.getElementById(link.scrollId)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (link.view) {
      navigate(link.view);
    }
    setMenuOpen(false);
  }

  const currentLangLabel = LANGS.find(l => l.code === lang)?.label || lang;

  return (
    <>
      {/* Tricolor bar */}
      <div className="h-1.5 tricolor-bar" />

      {/* Main header */}
      <header className="bg-[#1B3A6B] text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo + Brand */}
            <button
              onClick={() => navigate('home')}
              className="flex items-center gap-3 hover:opacity-90 transition-opacity"
            >
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <AshokaEmblem />
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-[#93b4e8] leading-none mb-0.5">
                  Government of India
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-lg font-bold leading-none font-serif tracking-wide">
                    PM-AJAY
                  </div>
                  <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider bg-[#FF9933] bg-opacity-25 text-[#FFD28A] border border-[#FF9933] border-opacity-40 leading-none">
                    PROTOTYPE
                  </span>
                </div>
                <div className="text-[10px] text-[#93b4e8] leading-none mt-0.5 hidden sm:block">
                  AI Livelihood Platform · Concept Prototype
                </div>
              </div>
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`px-3 py-2 text-sm font-medium rounded transition-colors ${
                    view === link.view && !link.scrollId
                      ? 'bg-[#FF9933] text-white'
                      : 'text-[#c5d8f0] hover:text-white hover:bg-[#2a5298]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              {/* Language picker */}
              <div className="relative">
                <button
                  onClick={() => { setLangOpen(!langOpen); setProfileOpen(false); }}
                  className="flex items-center gap-1 px-2.5 py-1.5 bg-[#2a4f8a] hover:bg-[#3563b5] rounded text-xs font-medium transition-colors"
                >
                  <span>🌐</span>
                  <span>{currentLangLabel}</span>
                  <span className="text-[10px]">▾</span>
                </button>
                {langOpen && (
                  <div className="absolute right-0 top-9 bg-white text-[#1B3A6B] rounded-lg shadow-xl border border-gray-200 py-1 z-50 min-w-[140px]">
                    {LANGS.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { setLang(l.code); setLangOpen(false); }}
                        className={`flex items-center justify-between w-full text-left px-4 py-2 text-sm hover:bg-[#f0f4fb] ${lang === l.code ? 'font-bold text-[#FF9933]' : ''}`}
                      >
                        <span>{l.label}</span>
                        {lang === l.code && <span className="text-[#FF9933]">✓</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Profile dropdown (logged-in citizen) */}
              {auth.isLoggedIn && auth.userType === 'citizen' && (
                <div className="relative">
                  <button
                    onClick={() => { setProfileOpen(!profileOpen); setLangOpen(false); }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#FF9933] hover:bg-[#e8851a] rounded-lg text-xs font-semibold transition-colors"
                  >
                    <div className="w-5 h-5 rounded-full bg-white bg-opacity-30 flex items-center justify-center text-[10px] font-bold">
                      {auth.userName.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:inline max-w-[80px] truncate">{auth.userName}</span>
                    <span className="text-[10px]">▾</span>
                  </button>
                  {profileOpen && (
                    <div className="absolute right-0 top-9 bg-white text-[#1B3A6B] rounded-xl shadow-xl border border-gray-200 py-2 z-50 min-w-[200px]">
                      <div className="px-4 py-2 border-b border-[#f0f4fb]">
                        <div className="font-semibold text-sm text-[#1B3A6B]">{auth.userName}</div>
                        <div className="text-xs text-[#9ca3af]">Citizen / Beneficiary</div>
                      </div>
                      {PROFILE_MENU.map((item) => (
                        <button
                          key={item.label}
                          onClick={() => { navigate(item.view); setProfileOpen(false); }}
                          className={`flex items-center justify-between w-full text-left px-4 py-2.5 text-sm hover:bg-[#f0f4fb] transition-colors ${
                            view === item.view ? 'text-[#FF9933] font-semibold' : 'text-[#1B3A6B]'
                          }`}
                        >
                          {item.label}
                          {view === item.view && <span className="text-[#FF9933] text-xs">●</span>}
                        </button>
                      ))}
                      <div className="border-t border-[#f0f4fb] mt-1 pt-1">
                        <button
                          onClick={() => { logout(); setProfileOpen(false); }}
                          className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Admin badge (when logged in as admin) */}
              {auth.isLoggedIn && auth.userType === 'admin' && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('admin')}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                      view === 'admin' ? 'bg-[#FF9933] text-white' : 'bg-[#2a4f8a] hover:bg-[#3563b5] text-white'
                    }`}
                  >
                    Admin Dashboard
                  </button>
                  <button
                    onClick={logout}
                    className="px-3 py-1.5 bg-[#2a4f8a] hover:bg-red-700 rounded text-xs font-medium transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              )}

              {/* Login button (not logged in) */}
              {!auth.isLoggedIn && (
                <button
                  onClick={() => navigate('login')}
                  className="px-4 py-1.5 bg-[#FF9933] hover:bg-[#e8851a] text-white rounded-lg text-xs font-semibold transition-colors"
                >
                  {t('nav_login', lang)}
                </button>
              )}

              {/* Mobile menu */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-1.5 rounded text-white"
              >
                {menuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#2a4f8a] bg-[#1B3A6B] px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                className="block w-full text-left px-3 py-2 text-sm text-[#c5d8f0] hover:text-white hover:bg-[#2a5298] rounded"
              >
                {link.label}
              </button>
            ))}
            {auth.isLoggedIn && auth.userType === 'citizen' && (
              <>
                <div className="border-t border-[#2a4f8a] pt-2 mt-2">
                  <div className="px-3 py-1 text-xs text-[#93b4e8] uppercase tracking-wider font-semibold">My Account</div>
                  {PROFILE_MENU.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => { navigate(item.view); setMenuOpen(false); }}
                      className="block w-full text-left px-3 py-2 text-sm text-[#c5d8f0] hover:text-white hover:bg-[#2a5298] rounded"
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    onClick={() => { logout(); setMenuOpen(false); }}
                    className="block w-full text-left px-3 py-2 text-sm text-red-400 hover:text-red-300 rounded"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            )}
            {!auth.isLoggedIn && (
              <button
                onClick={() => { navigate('login'); setMenuOpen(false); }}
                className="block w-full text-left px-3 py-2 text-sm text-[#FF9933] font-semibold hover:bg-[#2a5298] rounded"
              >
                {t('nav_login', lang)}
              </button>
            )}
          </div>
        )}
      </header>

      {/* Sub-nav breadcrumb for non-home screens */}
      {view !== 'home' && view !== 'admin' && view !== 'login' && (
        <div className="bg-[#e8eef8] border-b border-[#c5d0e8]">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2 text-xs text-[#4a5568]">
            <button onClick={() => navigate('home')} className="hover:text-[#1B3A6B] hover:underline">
              Home
            </button>
            <span>›</span>
            <span className="font-medium text-[#1B3A6B] capitalize">
              {view === 'voice' ? 'Voice Assessment' :
               view === 'profile' ? 'My Profile' :
               view === 'skillgap' ? 'Skill Gap Analysis' :
               view === 'pathways' ? 'Recommended Pathways' :
               view === 'opportunities' ? 'Local Opportunities' :
               view === 'roadmap' ? 'My Roadmap' : view}
            </span>
          </div>
        </div>
      )}
    </>
  );
}

function AshokaEmblem() {
  return (
    <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
      <circle cx="20" cy="20" r="14" stroke="#1B3A6B" strokeWidth="1.5" fill="none" />
      <circle cx="20" cy="20" r="3" fill="#1B3A6B" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        const rad = (angle * Math.PI) / 180;
        const x1 = 20 + 4 * Math.cos(rad);
        const y1 = 20 + 4 * Math.sin(rad);
        const x2 = 20 + 13 * Math.cos(rad);
        const y2 = 20 + 13 * Math.sin(rad);
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1B3A6B" strokeWidth="1" />
        );
      })}
      <rect x="13" y="26" width="14" height="2.5" rx="1" fill="#1B3A6B" />
      <rect x="11" y="28.5" width="18" height="2" rx="1" fill="#1B3A6B" />
    </svg>
  );
}
