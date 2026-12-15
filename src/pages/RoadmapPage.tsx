import { useState } from 'react';
import type { View } from '../App';
import { t } from '../i18n';
import { PATHWAYS } from '../data/pathways';

interface Props {
  navigate: (v: View) => void;
  lang: string;
  selectedPathwayId: number | null;
}

const PLATFORM_JOURNEY = [
  { step: 1, icon: '🎙️', title: 'Voice Assessment', desc: 'Speak in your language about your background, skills and goals. AI listens and builds your profile.', color: '#FF9933', bg: '#FFF3DC' },
  { step: 2, icon: '👤', title: 'Livelihood Profile', desc: 'AI maps your education, occupation, skills, experience, restrictions and location into a full livelihood profile.', color: '#1B3A6B', bg: '#e8eef8' },
  { step: 3, icon: '📊', title: 'Skill Gap Analysis', desc: 'Compare your existing skills to required competencies for your target role. Understand exactly what to develop.', color: '#7c3aed', bg: '#f5f3ff' },
  { step: 4, icon: '🗺️', title: 'NSQF-Aligned Pathway', desc: 'Receive a personalised training roadmap aligned to NSQF levels, RPL and PMKVY programmes.', color: '#2563eb', bg: '#dbeafe' },
  { step: 5, icon: '📚', title: 'Training & RPL', desc: 'Enroll in nearby training centres or get Recognition of Prior Learning (RPL) certification for existing skills.', color: '#0891b2', bg: '#e0f2fe' },
  { step: 6, icon: '🏅', title: 'Assessment & Certification', desc: 'Appear for NSDC-accredited assessment and receive an NSQF-recognised certificate valid nationwide.', color: '#d97706', bg: '#fffbeb' },
  { step: 7, icon: '📍', title: 'Local Opportunity', desc: 'Match with nearby jobs, apprenticeships or enterprise support programmes based on your certified skills.', color: '#138808', bg: '#dcf5dc' },
  { step: 8, icon: '🚀', title: 'Employment / Entrepreneurship', desc: 'Start your new career — salaried employment, apprenticeship, or your own enterprise with MUDRA support.', color: '#FF9933', bg: '#FFF3DC' },
  { step: 9, icon: '📈', title: 'Outcome Tracking', desc: 'PM-AJAY tracks your progress for 12 months post-certification to ensure sustained livelihood improvement.', color: '#1B3A6B', bg: '#e8eef8' },
];

const OUTCOME_TRACK = [
  { label: 'Assessment', done: true },
  { label: 'RPL Applied', done: true },
  { label: 'Training Enrolled', done: false },
  { label: 'Certified', done: false },
  { label: 'Employed', done: false },
];

function getMilestones(pathway: typeof PATHWAYS[0]) {
  const isSelfEmployment = pathway.type === 'Self-Employment';
  return [
    {
      id: 1,
      phase: 'Now',
      title: 'Current Skills',
      desc: 'Handloom Weaving · Zari Work · Pattern Design · Natural Dyeing',
      status: 'complete' as const,
      icon: '🧵',
      color: '#138808',
      bg: '#dcf5dc',
      duration: 'Your baseline',
      detail: '8 years experience. NSQF Level 2 equivalent recognised through your assessment.',
    },
    {
      id: 2,
      phase: 'Month 1–2',
      title: 'RPL Assessment',
      desc: 'Recognition of Prior Learning — get formal NSQF credit for your existing skills',
      status: 'active' as const,
      icon: '📋',
      color: '#FF9933',
      bg: '#FFF3DC',
      duration: '4–6 weeks',
      detail: 'NSDC accredited assessor visits at your local CSC or comes to your location. Get certified without attending training.',
    },
    {
      id: 3,
      phase: 'Month 2–5',
      title: 'Skill Gap Training',
      desc: pathway.training,
      status: 'upcoming' as const,
      icon: '📚',
      color: '#1B3A6B',
      bg: '#e8eef8',
      duration: pathway.duration,
      detail: `Free PMKVY training with ₹800/month stipend. ${pathway.placements}`,
    },
    {
      id: 4,
      phase: 'Month 5–6',
      title: 'Assessment & Certification',
      desc: `${pathway.nsqf} — ${pathway.sector} Certification`,
      status: 'upcoming' as const,
      icon: '🏅',
      color: '#7c3aed',
      bg: '#f5f3ff',
      duration: '2 weeks',
      detail: 'Written + practical assessment. Upon passing, receive NSDC-recognized certificate valid nationwide.',
    },
    {
      id: 5,
      phase: 'Month 6',
      title: isSelfEmployment ? 'Enterprise Launch' : 'Employment',
      desc: isSelfEmployment
        ? `Launch your ${pathway.title} enterprise — MUDRA loan support available`
        : `Placed as ${pathway.title} · ${pathway.placements}`,
      status: 'upcoming' as const,
      icon: '🚀',
      color: '#d97706',
      bg: '#fffbeb',
      duration: 'Ongoing',
      detail: `Target income: ${pathway.salary}. Post-placement tracking for 12 months.`,
    },
  ];
}

export default function RoadmapPage({ navigate, lang, selectedPathwayId }: Props) {
  const [expanded, setExpanded] = useState<number | null>(2);
  const [roadmapView, setRoadmapView] = useState<'personal' | 'platform'>('personal');
  const [roadmapSaved, setRoadmapSaved] = useState(false);

  const pathway = (selectedPathwayId ? PATHWAYS.find(p => p.id === selectedPathwayId) : null) ?? PATHWAYS[0];
  const MILESTONES = getMilestones(pathway);

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-8">

        <button
          onClick={() => navigate('pathways')}
          className="mb-4 text-sm text-[#4a5568] hover:text-[#1B3A6B] transition-colors flex items-center gap-1"
        >
          {t('back', lang)}
        </button>

        {/* View tabs */}
        <div className="flex bg-white rounded-xl border border-[#e2e8f0] p-1 mb-5 gap-1">
          <button
            onClick={() => setRoadmapView('personal')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              roadmapView === 'personal' ? 'bg-[#1B3A6B] text-white' : 'text-[#4a5568] hover:text-[#1B3A6B]'
            }`}
          >
            My Personalised Roadmap
          </button>
          <button
            onClick={() => setRoadmapView('platform')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              roadmapView === 'platform' ? 'bg-[#1B3A6B] text-white' : 'text-[#4a5568] hover:text-[#1B3A6B]'
            }`}
          >
            Platform Journey
          </button>
        </div>

        {roadmapSaved && (
          <div className="bg-[#dcf5dc] border border-[#138808] rounded-xl p-3 mb-4 text-sm text-[#0a5c05] font-medium flex items-center gap-2 fade-in-up">
            {t('roadmap_saved', lang)}
          </div>
        )}

        {/* Platform Journey view */}
        {roadmapView === 'platform' && (
          <div className="mb-6">
            <div className="bg-gradient-to-br from-[#1B3A6B] to-[#2a5298] text-white rounded-2xl p-6 mb-6 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-[#FF9933] opacity-10 rounded-full translate-x-10 translate-y-10" />
              <h2 className="font-serif text-xl font-bold mb-1 relative z-10">Overall Livelihood Platform Journey</h2>
              <p className="text-[#c5d8f0] text-sm relative z-10">From first conversation to sustained employment or enterprise — every step on PM-AJAY.</p>
            </div>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#e2e8f0]" />
              <div className="space-y-1">
                {PLATFORM_JOURNEY.map((m) => (
                  <div key={m.step} className="relative pl-16">
                    <div
                      className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md border-2 border-white z-10"
                      style={{ backgroundColor: m.bg }}
                    >
                      {m.icon}
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#e2e8f0] mb-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ backgroundColor: m.bg, color: m.color }}>
                          Step {m.step}
                        </span>
                        <h3 className="font-semibold text-[#1B3A6B] text-sm">{m.title}</h3>
                      </div>
                      <p className="text-xs text-[#6b7280] leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() => { setRoadmapSaved(true); setTimeout(() => setRoadmapSaved(false), 3000); }}
              className="w-full bg-[#138808] hover:bg-[#0a5c05] text-white py-3.5 rounded-xl text-sm font-semibold transition-all mt-4"
            >
              {t('save_platform', lang)}
            </button>
          </div>
        )}

        {roadmapView === 'personal' && (
        <>
        {/* Header */}
        <div className="bg-gradient-to-br from-[#1B3A6B] to-[#2a5298] text-white rounded-2xl p-6 mb-6 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-40 h-40 rounded-full bg-[#FF9933] opacity-10 translate-x-12 translate-y-12 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h1 className="font-serif text-xl font-bold">Savita's Livelihood Roadmap</h1>
              <span className="text-[10px] bg-[#FF9933] bg-opacity-30 border border-[#FF9933] border-opacity-40 text-[#FFD28A] px-2 py-1 rounded-lg font-semibold whitespace-nowrap">
                {pathway.icon} {pathway.title}
              </span>
            </div>
            <p className="text-[#c5d8f0] text-sm mb-4">
              Handloom Weaver → {pathway.title} · Est. {pathway.duration}
            </p>

            {/* Compact outcome tracker */}
            <div className="flex items-center gap-0">
              {OUTCOME_TRACK.map((step, i) => (
                <div key={step.label} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                        step.done ? 'bg-[#FF9933] border-[#FF9933] text-white' : 'border-[#5a82c5] text-[#5a82c5]'
                      }`}
                    >
                      {step.done ? '✓' : i + 1}
                    </div>
                    <span className="text-[9px] text-[#93b4e8] mt-1 max-w-[50px] text-center leading-tight">
                      {step.label}
                    </span>
                  </div>
                  {i < OUTCOME_TRACK.length - 1 && (
                    <div className={`h-0.5 w-8 mx-0.5 mb-4 ${step.done ? 'bg-[#FF9933]' : 'bg-[#2a4f8a]'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mb-6">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#e2e8f0]" />

          <div className="space-y-1">
            {MILESTONES.map((m) => (
              <div key={m.id} className="relative pl-16">
                <div
                  className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md border-2 border-white z-10 ${
                    m.status === 'complete' ? 'ring-2 ring-[#138808]' :
                    m.status === 'active' ? 'ring-2 ring-[#FF9933] ring-offset-2' : ''
                  }`}
                  style={{ backgroundColor: m.bg }}
                >
                  {m.icon}
                </div>

                <button
                  onClick={() => setExpanded(expanded === m.id ? null : m.id)}
                  className={`w-full text-left bg-white rounded-2xl shadow-sm border mb-3 overflow-hidden transition-all ${
                    m.status === 'active' ? 'border-[#FF9933]' : 'border-[#e2e8f0]'
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: m.bg, color: m.color }}
                          >
                            {m.phase}
                          </span>
                          {m.status === 'complete' && (
                            <span className="text-[10px] font-bold text-[#138808] uppercase">✓ Complete</span>
                          )}
                          {m.status === 'active' && (
                            <span className="text-[10px] font-bold text-[#FF9933] uppercase animate-pulse">● In Progress</span>
                          )}
                        </div>
                        <h3 className="font-semibold text-[#1B3A6B] text-sm">{m.title}</h3>
                        <p className="text-xs text-[#6b7280] mt-0.5 leading-relaxed">{m.desc}</p>
                      </div>
                      <span className="text-[#9ca3af] text-xs flex-shrink-0">{expanded === m.id ? '▲' : '▼'}</span>
                    </div>
                  </div>

                  {expanded === m.id && (
                    <div
                      className="px-4 pb-4 pt-2 border-t fade-in-up"
                      style={{ borderTopColor: m.bg, backgroundColor: m.bg + '88' }}
                    >
                      <p className="text-sm text-[#4a5568] leading-relaxed">{m.detail}</p>
                      {m.status === 'upcoming' && (
                        <button className="mt-3 text-sm font-semibold" style={{ color: m.color }}>
                          Learn more & prepare →
                        </button>
                      )}
                      {m.status === 'active' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); navigate('opportunities'); }}
                          className="mt-3 bg-[#FF9933] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#e8851a] transition-colors"
                        >
                          Find RPL Centre near me →
                        </button>
                      )}
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Post-training tracking */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#e2e8f0] mb-4">
          <h3 className="font-serif font-bold text-[#1B3A6B] mb-3">📊 Post-Training Outcome Tracking</h3>
          <p className="text-sm text-[#4a5568] mb-4 leading-relaxed">
            PM-AJAY tracks your progress for 12 months after certification to ensure you achieve your livelihood goals.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Month 3 Check-in', status: 'Pending', color: '#9ca3af' },
              { label: 'Month 6 Placement', status: 'Pending', color: '#9ca3af' },
              { label: 'Month 12 Income', status: 'Pending', color: '#9ca3af' },
            ].map((tl) => (
              <div key={tl.label} className="bg-[#f9fafb] rounded-xl p-3 text-center border border-[#e2e8f0]">
                <div className="text-lg mb-1">🔔</div>
                <div className="text-xs font-medium text-[#4a5568]">{tl.label}</div>
                <div className="text-[10px] text-[#9ca3af] mt-0.5">{tl.status}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Channel availability */}
        <div className="bg-[#FFF3DC] rounded-2xl p-5 border border-[#FF9933] border-opacity-30 mb-6">
          <h3 className="font-semibold text-[#7c4a03] mb-3 text-sm">📱 Access your roadmap anywhere</h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            {[
              { icon: '📱', label: 'WhatsApp', desc: 'Send "AJAY" to 9XXXX-XXXXX' },
              { icon: '📞', label: 'IVR Call', desc: 'Call 1800-XXX-XXXX (Free)' },
              { icon: '🏪', label: 'CSC Kiosk', desc: 'Visit your local Common Service Centre' },
              { icon: '💻', label: 'Web Portal', desc: 'pmajay.gov.in' },
            ].map((ch) => (
              <div key={ch.label} className="flex items-start gap-2">
                <span className="text-base">{ch.icon}</span>
                <div>
                  <div className="font-semibold text-[#7c4a03]">{ch.label}</div>
                  <div className="text-[#92600a]">{ch.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => { setRoadmapSaved(true); setTimeout(() => setRoadmapSaved(false), 3000); }}
          className="w-full bg-[#138808] hover:bg-[#0a5c05] text-white py-3 rounded-xl text-sm font-semibold transition-all mb-3 flex items-center justify-center gap-2"
        >
          {t('save_personal', lang)}
        </button>

        <div className="flex gap-3">
          <button
            onClick={() => navigate('opportunities')}
            className="flex-1 bg-[#1B3A6B] hover:bg-[#2a5298] text-white py-4 rounded-xl text-sm font-semibold transition-all"
          >
            {t('find_centres', lang)}
          </button>
          <button
            onClick={() => navigate('home')}
            className="flex-1 bg-white border border-[#e2e8f0] text-[#4a5568] hover:bg-[#f0f4fb] py-4 rounded-xl text-sm font-semibold transition-all"
          >
            {t('back_to_home', lang)}
          </button>
        </div>
        </>
        )}
      </div>
    </div>
  );
}
