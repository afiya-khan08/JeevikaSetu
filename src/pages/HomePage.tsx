import type { View } from '../App';
import { t } from '../i18n';

interface Props {
  navigate: (v: View) => void;
  lang: string;
}

const STEPS = [
  { titleKey: 'step_talk', descKey: 'step_talk_desc', icon: '🎙️', color: '#FF9933' },
  { titleKey: 'step_understand', descKey: 'step_understand_desc', icon: '🧠', color: '#1B3A6B' },
  { titleKey: 'step_match', descKey: 'step_match_desc', icon: '✨', color: '#138808' },
  { titleKey: 'step_forward', descKey: 'step_forward_desc', icon: '🚀', color: '#FF9933' },
];

const FEATURES = [
  { icon: '🏺', titleKey: 'feat_1_title', descKey: 'feat_1_desc' },
  { icon: '🗣️', titleKey: 'feat_2_title', descKey: 'feat_2_desc' },
  { icon: '🤔', titleKey: 'feat_3_title', descKey: 'feat_3_desc' },
  { icon: '💼', titleKey: 'feat_4_title', descKey: 'feat_4_desc' },
  { icon: '📍', titleKey: 'feat_5_title', descKey: 'feat_5_desc' },
  { icon: '📊', titleKey: 'feat_6_title', descKey: 'feat_6_desc' },
];

const TESTIMONIALS = [
  {
    name: 'Savita Devi',
    location: 'Varanasi, UP',
    skill: 'Handloom Weaver',
    quote: 'The assistant asked me in Hindi about my work. It told me my weaving skills match Textile Production roles. I enrolled in training last month.',
    outcome: 'Enrolled in PMKVY course',
    color: '#FFF3DC',
    border: '#FF9933',
  },
  {
    name: 'Ramesh Kumar',
    location: 'Patna, Bihar',
    skill: 'Auto Mechanic',
    quote: 'I spoke about repairing vehicles for 12 years. The system matched me to Electric Vehicle Technician — I never knew such a path existed.',
    outcome: 'Placed as EV Technician',
    color: '#dcf5dc',
    border: '#138808',
  },
  {
    name: 'Meena Bai',
    location: 'Jaipur, Rajasthan',
    skill: 'Block Print Artist',
    quote: 'My block printing became a "Textile Design" qualification. Now I train others in the same craft.',
    outcome: 'Became a trainer',
    color: '#e8eef8',
    border: '#1B3A6B',
  },
];

function scrollToHIW() {
  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
}

export default function HomePage({ navigate, lang }: Props) {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="bg-[#1B3A6B] text-white relative overflow-hidden">
        {/* Subtle diagonal shading */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(135deg, #142d56 0%, #1B3A6B 50%, #1a3f7a 100%)' }}
        />
        {/* Tricolor accent at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 h-1 tricolor-bar pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 relative">
          <div className="grid md:grid-cols-5 gap-10 lg:gap-16 items-center">

            {/* LEFT — Text */}
            <div className="md:col-span-3">
              <div className="inline-flex items-center gap-2.5 border border-[#FF9933]/40 bg-[#FF9933]/10 rounded-full px-4 py-1.5 text-sm text-[#FFD28A] mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF9933] shrink-0 animate-pulse" />
                {t('hero_pill', lang)}
              </div>

              <h1 className="font-serif text-4xl md:text-[2.75rem] lg:text-5xl font-bold leading-[1.15] tracking-tight mb-6">
                {t('hero_headline', lang)}
              </h1>

              <p className="text-[#b8cfe8] text-lg leading-relaxed mb-10 max-w-xl">
                {t('hero_subtitle', lang)}
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('voice')}
                  className="inline-flex items-center gap-2.5 bg-[#FF9933] hover:bg-[#e8851a] text-white px-7 py-3.5 rounded-lg text-base font-semibold transition-colors shadow-md"
                >
                  {t('hero_start_btn', lang)}
                </button>
                <button
                  onClick={scrollToHIW}
                  className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 text-white/80 hover:text-white px-6 py-3.5 rounded-lg text-base font-medium transition-colors"
                >
                  {t('hero_how_it_works', lang)}
                </button>
              </div>
            </div>

            {/* RIGHT — Visual */}
            <div className="md:col-span-2 hidden md:flex items-center justify-center">
              <LivelihoodMapVisual lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERSHIP BAR ── */}
      <div className="bg-white border-y border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-8 flex-wrap justify-center md:justify-start text-sm">
          <span className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider whitespace-nowrap">
            {t('hero_partners_label', lang)}
          </span>
          {['Ministry of Rural Development', 'NSDC', 'PMKVY', 'DDU-GKY', 'State Skill Missions'].map((p) => (
            <span key={p} className="text-[#4a5568] font-medium whitespace-nowrap">{p}</span>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="bg-[#F5F7FA] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF9933] mb-2 block">
              {t('section_process', lang)}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1B3A6B] mb-3">
              {t('hiw_heading', lang)}
            </h2>
            <p className="text-[#4a5568] max-w-xl mx-auto text-base">
              {t('hiw_sub', lang)}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={step.titleKey} className="relative">
                {i < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-10 h-0.5 bg-[#c5d0e8] z-0"
                    style={{ left: 'calc(100% - 1.25rem)', width: 'calc(100% - 1.25rem)' }}
                  />
                )}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e2e8f0] relative z-10">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4"
                    style={{ backgroundColor: step.color + '18' }}
                  >
                    {step.icon}
                  </div>
                  <div className="text-xs font-bold text-[#9ca3af] uppercase tracking-widest mb-1">
                    {t('step_label', lang)} {i + 1}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1B3A6B] mb-2">
                    {t(step.titleKey, lang)}
                  </h3>
                  <p className="text-sm text-[#4a5568] leading-relaxed">
                    {t(step.descKey, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#138808] mb-2 block">
              {t('section_features_eyebrow', lang)}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1B3A6B]">
              {t('section_features_heading', lang)}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.titleKey} className="p-6 rounded-xl border border-[#e2e8f0] bg-white hover:border-[#c5d0e8] transition-colors">
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-[#1B3A6B] text-base mb-2">{t(f.titleKey, lang)}</h3>
                <p className="text-sm text-[#4a5568] leading-relaxed">{t(f.descKey, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-[#F5F7FA] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#1B3A6B]">
              {t('section_test_heading', lang)}
            </h2>
            <p className="text-[#4a5568] mt-2">{t('section_test_sub', lang)}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-xl p-6 shadow-sm border-l-4"
                style={{ borderLeftColor: item.border }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-base font-bold shrink-0"
                    style={{ backgroundColor: item.color, color: item.border }}
                  >
                    {item.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-[#1B3A6B] text-sm">{item.name}</div>
                    <div className="text-xs text-[#6b7280]">{item.location}</div>
                    <div className="text-xs text-[#9ca3af]">{item.skill}</div>
                  </div>
                </div>
                <p className="text-sm text-[#4a5568] leading-relaxed italic mb-4">
                  "{item.quote}"
                </p>
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: item.color, color: item.border }}
                >
                  ✓ {item.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0d1f3c] text-[#93b4e8] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-white font-bold mb-3 font-serif text-lg">PM-AJAY</div>
              <p className="text-xs leading-relaxed text-[#7a9cc4]">
                {t('footer_description', lang)}
              </p>
            </div>
            <div>
              <div className="text-white font-semibold mb-3 text-sm">{t('footer_quick_links', lang)}</div>
              <ul className="space-y-1.5 text-xs">
                {['About PM-AJAY', 'Privacy Policy', 'Grievance Redressal', 'Screen Reader Access', 'RTI'].map((l) => (
                  <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-white font-semibold mb-3 text-sm">{t('footer_help', lang)}</div>
              <ul className="space-y-1.5 text-xs">
                <li>📞 {t('footer_tollfree', lang)}: 1800-xxx-xxxx</li>
                <li>📱 WhatsApp: +91 9xxxx-xxxxx</li>
                <li>📧 pmajay@gov.in</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#1e3460] pt-6 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div>{t('footer_copyright', lang)}</div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#1e3460] rounded text-[10px]">GIGW Compliant</span>
              <span className="px-2 py-0.5 bg-[#1e3460] rounded text-[10px]">WCAG 2.1 AA</span>
              <span className="px-2 py-0.5 bg-[#1e3460] rounded text-[10px]">Last updated: Sept 2024</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LivelihoodMapVisual({ lang }: { lang: string }) {
  const opportunities = [
    { x: 105, y: 108, type: 'T', color: '#2563eb' },
    { x: 300, y: 85,  type: 'T', color: '#2563eb' },
    { x: 355, y: 190, type: 'J', color: '#d97706' },
    { x: 160, y: 210, type: 'A', color: '#7c3aed' },
    { x: 80,  y: 235, type: 'E', color: '#059669' },
  ];

  return (
    <div className="relative w-full max-w-[400px]">
      {/* Map container */}
      <div className="relative rounded-xl overflow-hidden shadow-2xl border border-[#2a5298]" style={{ background: '#1a3f7a' }}>
        <svg viewBox="0 0 420 300" width="100%" height="auto" style={{ display: 'block' }}>
          <rect width="420" height="300" fill="#1a3f7a" />
          <path d="M0,60 Q80,40 160,55 Q240,70 300,50 Q360,30 420,55 L420,0 L0,0 Z" fill="#1e4a8a" opacity="0.6" />
          <path d="M0,240 Q100,230 200,245 Q300,260 420,240 L420,300 L0,300 Z" fill="#162d5e" opacity="0.8" />
          {/* Ganges River */}
          <path d="M0,195 Q60,180 130,188 Q200,196 260,188 Q320,180 380,192 Q400,196 420,190" stroke="#4a90d9" strokeWidth="18" fill="none" opacity="0.35" />
          <path d="M0,193 Q60,178 130,186 Q200,194 260,186 Q320,178 380,190 Q400,194 420,188" stroke="#60a5f5" strokeWidth="6" fill="none" opacity="0.5" />
          <text x="200" y="193" fill="rgba(147,196,245,0.6)" fontSize="8" textAnchor="middle" fontStyle="italic">Ganga</text>
          {/* Roads */}
          <line x1="0" y1="155" x2="420" y2="155" stroke="#2d5fa0" strokeWidth="3.5" />
          <line x1="0" y1="155" x2="420" y2="155" stroke="#4a7bbf" strokeWidth="1" />
          <line x1="210" y1="0" x2="210" y2="180" stroke="#2d5fa0" strokeWidth="2.5" />
          <line x1="210" y1="0" x2="210" y2="180" stroke="#4a7bbf" strokeWidth="0.8" />
          <line x1="0" y1="100" x2="300" y2="100" stroke="#2d5fa0" strokeWidth="1.5" opacity="0.7" />
          <line x1="100" y1="0" x2="100" y2="175" stroke="#2d5fa0" strokeWidth="1.5" opacity="0.7" />
          <line x1="320" y1="30" x2="320" y2="175" stroke="#2d5fa0" strokeWidth="1.5" opacity="0.7" />
          <line x1="100" y1="100" x2="210" y2="155" stroke="#2d5fa0" strokeWidth="1.2" opacity="0.6" />
          <line x1="210" y1="155" x2="320" y2="100" stroke="#2d5fa0" strokeWidth="1.2" opacity="0.6" />
          {/* Neighborhood labels */}
          <text x="55" y="88" fill="rgba(147,180,232,0.55)" fontSize="8.5" fontWeight="500">Sigra</text>
          <text x="168" y="72" fill="rgba(147,180,232,0.55)" fontSize="8.5">Madanpura</text>
          <text x="335" y="72" fill="rgba(147,180,232,0.55)" fontSize="8.5">Shivpur</text>
          <text x="36" y="222" fill="rgba(147,180,232,0.55)" fontSize="8.5">Nadesar</text>
          <text x="330" y="225" fill="rgba(147,180,232,0.55)" fontSize="8">Orderly Bazar</text>
          {/* Distance rings */}
          <circle cx="210" cy="155" r="55"  stroke="#FF9933" strokeWidth="0.8" fill="none" strokeDasharray="3,4" opacity="0.25" />
          <circle cx="210" cy="155" r="100" stroke="#FF9933" strokeWidth="0.8" fill="none" strokeDasharray="3,4" opacity="0.15" />
          <text x="263" y="108" fill="rgba(255,153,51,0.45)" fontSize="7">5 km</text>
          {/* Dashed lines */}
          {opportunities.map((opp, i) => (
            <line key={i} x1="210" y1="155" x2={opp.x} y2={opp.y} stroke={opp.color} strokeWidth="1" strokeDasharray="4,3" opacity="0.4" />
          ))}
          {/* Opportunity markers */}
          {opportunities.map((opp, i) => (
            <g key={i}>
              <circle cx={opp.x} cy={opp.y} r="13" fill={opp.color} opacity="0.9" />
              <circle cx={opp.x} cy={opp.y} r="13" fill="none" stroke="white" strokeWidth="1.5" opacity="0.7" />
              <text x={opp.x} y={opp.y + 4.5} fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">{opp.type}</text>
            </g>
          ))}
          {/* User location */}
          <circle cx="210" cy="155" r="14" fill="#FF9933" opacity="0.2" />
          <circle cx="210" cy="155" r="9"  fill="#FF9933" opacity="0.9" />
          <circle cx="210" cy="155" r="9"  fill="none" stroke="white" strokeWidth="2" />
          <circle cx="210" cy="155" r="3"  fill="white" />
          <rect x="170" y="166" width="80" height="14" rx="7" fill="rgba(0,0,0,0.45)" />
          <text x="210" y="176" fill="white" fontSize="7.5" textAnchor="middle" fontWeight="500">
            {t('you_are_here', lang)}
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 justify-center">
        {[
          { type: 'T', color: '#2563eb', labelKey: 'map_training' },
          { type: 'J', color: '#d97706', labelKey: 'map_jobs' },
          { type: 'A', color: '#7c3aed', labelKey: 'map_apprenticeship' },
          { type: 'E', color: '#059669', labelKey: 'map_enterprise' },
        ].map((l) => (
          <span key={l.type} className="flex items-center gap-1.5 text-xs text-[#93b4e8]">
            <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0" style={{ backgroundColor: l.color }}>
              {l.type}
            </span>
            {t(l.labelKey, lang)}
          </span>
        ))}
        <span className="flex items-center gap-1.5 text-xs text-[#93b4e8]">
          <span className="w-4 h-4 rounded-full bg-[#FF9933] inline-block border-2 border-white shrink-0" />
          {t('map_you', lang)}
        </span>
      </div>

      {/* Pathway caption */}
      <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[#93b4e8] flex-wrap">
        <span className="bg-white/10 rounded-full px-3 py-1">{t('map_skill', lang)}</span>
        <span className="text-[#FF9933]">→</span>
        <span className="bg-white/10 rounded-full px-3 py-1">{t('map_training', lang)}</span>
        <span className="text-[#FF9933]">→</span>
        <span className="bg-white/10 rounded-full px-3 py-1">{t('map_opportunity', lang)}</span>
        <span className="text-[#FF9933]">→</span>
        <span className="bg-white/10 rounded-full px-3 py-1">{t('map_income', lang)}</span>
      </div>
    </div>
  );
}
