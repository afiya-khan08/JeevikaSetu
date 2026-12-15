import { useState } from 'react';
import type { View, AuthState } from '../App';
import { t } from '../i18n';

interface Props {
  login: (userType: 'citizen' | 'admin', userName: string) => void;
  navigate: (v: View) => void;
  lang: string;
}

function AshokaChakra() {
  return (
    <svg viewBox="0 0 40 40" width="28" height="28" fill="none">
      <circle cx="20" cy="20" r="14" stroke="#1B3A6B" strokeWidth="1.5" fill="none" />
      <circle cx="20" cy="20" r="3" fill="#1B3A6B" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        const rad = (angle * Math.PI) / 180;
        const x1 = 20 + 4 * Math.cos(rad);
        const y1 = 20 + 4 * Math.sin(rad);
        const x2 = 20 + 13 * Math.cos(rad);
        const y2 = 20 + 13 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1B3A6B" strokeWidth="1" />;
      })}
    </svg>
  );
}

export default function LoginPage({ login, navigate, lang }: Props) {
  const [mode, setMode] = useState<'choose' | 'citizen' | 'admin'>('choose');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [adminId, setAdminId] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [error, setError] = useState('');

  function handleCitizenLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) { setError(t('login_error_name', lang)); return; }
    login('citizen', name.trim());
  }

  function handleAdminLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!adminId.trim() || !adminPass.trim()) { setError(t('login_error_credentials', lang)); return; }
    login('admin', adminId.trim());
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#e8eef8] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Gov header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-md mb-3">
            <AshokaChakra />
          </div>
          <div className="text-xs text-[#6b7280] uppercase tracking-widest mb-1">{t('login_gov', lang)}</div>
          <h1 className="font-serif text-2xl font-bold text-[#1B3A6B]">{t('login_portal_title', lang)}</h1>
          <p className="text-sm text-[#6b7280] mt-1">{t('login_portal_sub', lang)}</p>
        </div>

        {/* Tricolor bar */}
        <div className="h-1 rounded-t-xl overflow-hidden mb-0" style={{ background: 'linear-gradient(to right, #FF9933 33%, white 33%, white 66%, #138808 66%)' }} />

        {mode === 'choose' && (
          <div className="bg-white rounded-b-2xl shadow-lg overflow-hidden border border-[#e2e8f0] border-t-0">
            <div className="p-6 pb-4 border-b border-[#f0f4fb]">
              <h2 className="font-serif text-lg font-bold text-[#1B3A6B] text-center">{t('login_select_portal', lang)}</h2>
              <p className="text-sm text-[#6b7280] text-center mt-1">{t('login_choose_sub', lang)}</p>
            </div>

            <div className="p-6 space-y-4">
              {/* Citizen login */}
              <button
                onClick={() => { setMode('citizen'); setError(''); }}
                className="w-full group border-2 border-[#e2e8f0] hover:border-[#1B3A6B] rounded-xl p-5 text-left transition-all hover:bg-[#f5f8ff]"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#e8eef8] flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-[#1B3A6B] transition-colors">
                    <span className="group-hover:hidden">👤</span>
                    <span className="hidden group-hover:block text-white text-lg font-bold">→</span>
                  </div>
                  <div>
                    <div className="font-semibold text-[#1B3A6B] text-base mb-0.5">{t('login_citizen_title', lang)}</div>
                    <div className="text-sm text-[#6b7280] leading-snug">
                      {t('login_citizen_desc', lang)}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {[t('login_badge_voice', lang), t('login_badge_profile', lang), t('login_badge_opps', lang)].map(lbl => (
                        <span key={lbl} className="text-[10px] bg-[#e8eef8] text-[#2a5298] px-2 py-0.5 rounded-full font-medium">{lbl}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>

              {/* Admin login */}
              <button
                onClick={() => { setMode('admin'); setError(''); }}
                className="w-full group border-2 border-[#e2e8f0] hover:border-[#FF9933] rounded-xl p-5 text-left transition-all hover:bg-[#fffbf5]"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FFF3DC] flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-[#FF9933] transition-colors">
                    <span className="group-hover:hidden">🏛️</span>
                    <span className="hidden group-hover:block text-white text-lg font-bold">→</span>
                  </div>
                  <div>
                    <div className="font-semibold text-[#7c4a03] text-base mb-0.5">{t('login_admin_title', lang)}</div>
                    <div className="text-sm text-[#6b7280] leading-snug">
                      {t('login_admin_desc', lang)}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {[t('login_badge_dashboard', lang), t('login_badge_analytics', lang), t('login_badge_management', lang)].map(lbl => (
                        <span key={lbl} className="text-[10px] bg-[#FFF3DC] text-[#7c4a03] px-2 py-0.5 rounded-full font-medium">{lbl}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="px-6 pb-6 text-center">
              <button
                onClick={() => navigate('home')}
                className="text-sm text-[#6b7280] hover:text-[#1B3A6B] transition-colors"
              >
                {t('login_back_home', lang)}
              </button>
            </div>
          </div>
        )}

        {mode === 'citizen' && (
          <div className="bg-white rounded-b-2xl shadow-lg overflow-hidden border border-[#e2e8f0] border-t-0">
            <div className="p-6 pb-4 border-b border-[#f0f4fb]">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-9 h-9 rounded-xl bg-[#e8eef8] flex items-center justify-center text-lg">👤</div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#1B3A6B]">{t('login_citizen_title', lang)}</h2>
                  <p className="text-xs text-[#6b7280]">{t('login_enter_details', lang)}</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleCitizenLogin} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wider block mb-1.5">
                  {t('login_name_label', lang)}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => { setName(e.target.value); setError(''); }}
                  placeholder={t('login_name_placeholder', lang)}
                  className="w-full border border-[#d1d5db] rounded-xl px-4 py-3 text-sm text-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-[#1B3A6B] focus:border-transparent"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wider block mb-1.5">
                  {t('login_mobile_label', lang)} <span className="text-[#9ca3af] font-normal normal-case">{t('login_mobile_optional', lang)}</span>
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={e => setMobile(e.target.value)}
                  placeholder="+91 XXXXX-XXXXX"
                  className="w-full border border-[#d1d5db] rounded-xl px-4 py-3 text-sm text-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-[#1B3A6B] focus:border-transparent"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-700">{error}</div>
              )}

              <div className="bg-[#f0f4fb] rounded-xl p-3 text-xs text-[#4a5568]">
                <span className="font-medium text-[#1B3A6B]">{t('login_privacy_note', lang)}</span>{' '}
                {t('login_privacy_detail', lang)}
              </div>

              <button
                type="submit"
                className="w-full bg-[#1B3A6B] hover:bg-[#2a5298] text-white py-3.5 rounded-xl text-base font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>🎙️</span>
                {t('login_continue_btn', lang)}
              </button>

              <button
                type="button"
                onClick={() => { setMode('choose'); setError(''); }}
                className="w-full text-sm text-[#6b7280] hover:text-[#1B3A6B] py-1 transition-colors"
              >
                {t('back', lang)}
              </button>
            </form>
          </div>
        )}

        {mode === 'admin' && (
          <div className="bg-white rounded-b-2xl shadow-lg overflow-hidden border border-[#e2e8f0] border-t-0">
            <div className="p-6 pb-4 border-b border-[#f0f4fb]">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-9 h-9 rounded-xl bg-[#FFF3DC] flex items-center justify-center text-lg">🏛️</div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#7c4a03]">{t('login_admin_title', lang)}</h2>
                  <p className="text-xs text-[#6b7280]">{t('login_admin_subtitle', lang)}</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleAdminLogin} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wider block mb-1.5">
                  {t('login_employee_id_label', lang)}
                </label>
                <input
                  type="text"
                  value={adminId}
                  onChange={e => { setAdminId(e.target.value); setError(''); }}
                  placeholder={t('login_employee_id_placeholder', lang)}
                  className="w-full border border-[#d1d5db] rounded-xl px-4 py-3 text-sm text-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-[#FF9933] focus:border-transparent"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#4a5568] uppercase tracking-wider block mb-1.5">
                  {t('login_password_label', lang)}
                </label>
                <input
                  type="password"
                  value={adminPass}
                  onChange={e => { setAdminPass(e.target.value); setError(''); }}
                  placeholder={t('login_password_placeholder', lang)}
                  className="w-full border border-[#d1d5db] rounded-xl px-4 py-3 text-sm text-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-[#FF9933] focus:border-transparent"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-700">{error}</div>
              )}

              <div className="bg-[#fffbeb] border border-[#FFF3DC] rounded-xl p-3 text-xs text-[#92600a]">
                {t('login_demo_note', lang)}
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF9933] hover:bg-[#e8851a] text-white py-3.5 rounded-xl text-base font-semibold transition-all"
              >
                {t('login_admin_signin_btn', lang)}
              </button>

              <button
                type="button"
                onClick={() => { setMode('choose'); setError(''); }}
                className="w-full text-sm text-[#6b7280] hover:text-[#1B3A6B] py-1 transition-colors"
              >
                {t('back', lang)}
              </button>
            </form>
          </div>
        )}

        <p className="text-center text-xs text-[#9ca3af] mt-6">
          {t('login_footer', lang)}
        </p>
      </div>
    </div>
  );
}
