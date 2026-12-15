import { useState } from 'react';
import type { View } from '../App';
import { t } from '../i18n';

interface Props {
  navigate: (v: View) => void;
  lang: string;
}

const TARGET_ROLE = {
  title: 'Textile Production Supervisor',
  nsqf: 'NSQF Level 4',
  sector: 'Textiles & Apparel',
  match: 72,
};

const SKILLS = {
  possessed: [
    { name: 'Handloom Machine Operation', level: 'Proficient', years: 8 },
    { name: 'Traditional Pattern Design', level: 'Expert', years: 8 },
    { name: 'Natural Dyeing Techniques', level: 'Proficient', years: 5 },
    { name: 'Zari & Embroidery Work', level: 'Expert', years: 6 },
    { name: 'Raw Material Quality Check', level: 'Basic', years: 3 },
    { name: 'Yarn Counting & Selection', level: 'Proficient', years: 4 },
  ],
  toAcquire: [
    { name: 'Power Loom Operation', weeks: 6, priority: 'High', reason: 'Required for industrial textile roles' },
    { name: 'Computer-Aided Design (CAD)', weeks: 8, priority: 'High', reason: 'Core skill for design roles above NSQF Level 3' },
    { name: 'Production Planning & Scheduling', weeks: 4, priority: 'Medium', reason: 'Needed for supervisory positions' },
    { name: 'Team Leadership & Communication', weeks: 3, priority: 'Medium', reason: 'Supervisory role requirement' },
    { name: 'Export Documentation Basics', weeks: 2, priority: 'Low', reason: 'Useful for export-focused enterprises' },
  ],
};

const ALT_ROLES = [
  { title: 'Handloom Artisan Trainer', match: 88, nsqf: 'Level 3', gap: 'Low' },
  { title: 'Textile Design Associate', match: 78, nsqf: 'Level 4', gap: 'Medium' },
  { title: 'Garment Quality Inspector', match: 65, nsqf: 'Level 3', gap: 'Medium' },
];

const priorityColor = { High: '#dc2626', Medium: '#d97706', Low: '#059669' };
const priorityBg = { High: '#fef2f2', Medium: '#fffbeb', Low: '#f0fdf4' };

export default function SkillGapPage({ navigate, lang }: Props) {
  const [activeTab, setActiveTab] = useState<'gap' | 'alternatives'>('gap');

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12">
      <div className="max-w-3xl mx-auto px-4 pt-8">

        <button
          onClick={() => navigate('profile')}
          className="mb-4 text-sm text-[#4a5568] hover:text-[#1B3A6B] transition-colors flex items-center gap-1"
        >
          {t('back', lang)}
        </button>

        {/* Motivational banner */}
        <div className="bg-gradient-to-r from-[#1B3A6B] to-[#2a5298] text-white rounded-2xl p-6 mb-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-[#FF9933] opacity-10 rounded-full translate-x-12 -translate-y-8"></div>
          <h1 className="font-serif text-xl font-bold mb-1">
            {t('skillgap_banner_title', lang)}
          </h1>
          <p className="text-[#c5d8f0] text-sm">
            {t('skillgap_banner_sub', lang)} <strong>Handloom Weaver with 8 years experience</strong>
          </p>
        </div>

        {/* Target role card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs text-[#9ca3af] uppercase tracking-wider mb-1">{t('skillgap_primary_role', lang)}</div>
              <h2 className="font-serif text-xl font-bold text-[#1B3A6B] mb-1">{TARGET_ROLE.title}</h2>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="bg-[#e8eef8] text-[#2a5298] text-xs px-2.5 py-1 rounded-full font-medium">{TARGET_ROLE.nsqf}</span>
                <span className="bg-[#f0f4fb] text-[#4a5568] text-xs px-2.5 py-1 rounded-full">{TARGET_ROLE.sector}</span>
              </div>
            </div>
            {/* Match circle */}
            <div className="flex-shrink-0 text-center">
              <div className="w-16 h-16 rounded-full border-4 border-[#138808] flex items-center justify-center bg-[#dcf5dc]">
                <span className="font-bold text-[#138808] text-lg">{TARGET_ROLE.match}%</span>
              </div>
              <div className="text-[10px] text-[#6b7280] mt-1">{t('skillgap_match_label', lang)}</div>
              <div className="text-[9px] text-[#9ca3af] mt-0.5 leading-tight max-w-[64px]">
                skills, location &amp; experience
              </div>
            </div>
          </div>

          {/* Overall progress */}
          <div className="mt-4 pt-4 border-t border-[#f0f4fb]">
            <div className="flex justify-between text-xs text-[#6b7280] mb-1.5">
              <span>{SKILLS.possessed.length} of {SKILLS.possessed.length + SKILLS.toAcquire.length} {t('skillgap_comp_met', lang)}</span>
              <span>{TARGET_ROLE.match}% ready</span>
            </div>
            <div className="h-3 bg-[#e2e8f0] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full progress-fill"
                style={{
                  width: `${TARGET_ROLE.match}%`,
                  background: 'linear-gradient(to right, #138808, #22c55e)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-white rounded-xl border border-[#e2e8f0] p-1 mb-4 gap-1">
          <button
            onClick={() => setActiveTab('gap')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'gap' ? 'bg-[#1B3A6B] text-white' : 'text-[#4a5568] hover:text-[#1B3A6B]'
            }`}
          >
            {t('skillgap_tab_gap', lang)}
          </button>
          <button
            onClick={() => setActiveTab('alternatives')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'alternatives' ? 'bg-[#1B3A6B] text-white' : 'text-[#4a5568] hover:text-[#1B3A6B]'
            }`}
          >
            {t('skillgap_tab_alt', lang)}
          </button>
        </div>

        {activeTab === 'gap' && (
          <>
            {/* Skills you have */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-4">
              <h3 className="font-semibold text-[#138808] mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#dcf5dc] text-[#138808] text-sm flex items-center justify-center font-bold">✓</span>
                {t('skillgap_have', lang)} ({SKILLS.possessed.length})
              </h3>
              <div className="space-y-3">
                {SKILLS.possessed.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#138808] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[10px] font-bold">✓</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[#1a1a2e]">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            skill.level === 'Expert' ? 'bg-[#dcf5dc] text-[#138808]' :
                            skill.level === 'Proficient' ? 'bg-[#e8eef8] text-[#2a5298]' :
                            'bg-[#f0f4fb] text-[#4a5568]'
                          }`}>
                            {skill.level}
                          </span>
                          <span className="text-[11px] text-[#9ca3af]">{skill.years}yr</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills to acquire */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-6">
              <h3 className="font-semibold text-[#FF9933] mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FFF3DC] text-[#FF9933] text-sm flex items-center justify-center">○</span>
                {t('skillgap_develop', lang)} ({SKILLS.toAcquire.length}) — Est. 23 weeks total
              </h3>
              <div className="space-y-3">
                {SKILLS.toAcquire.map((skill) => (
                  <div
                    key={skill.name}
                    className="border border-[#e2e8f0] rounded-xl p-4"
                    style={{ borderLeftColor: priorityColor[skill.priority as keyof typeof priorityColor], borderLeftWidth: 3 }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="text-sm font-medium text-[#1a1a2e]">{skill.name}</span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{
                            backgroundColor: priorityBg[skill.priority as keyof typeof priorityBg],
                            color: priorityColor[skill.priority as keyof typeof priorityColor],
                          }}
                        >
                          {skill.priority}
                        </span>
                        <span className="text-xs text-[#9ca3af]">~{skill.weeks}w</span>
                      </div>
                    </div>
                    <p className="text-xs text-[#6b7280]">{skill.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'alternatives' && (
          <div className="space-y-3 mb-6">
            <p className="text-sm text-[#4a5568] bg-white rounded-xl p-4 border border-[#e2e8f0]">
              {t('skillgap_alt_intro', lang)}
              <span className="block text-[10px] text-[#b0b8c8] italic mt-1">{t('skillgap_match_scores_note', lang)} · Illustrative data</span>
            </p>
            {ALT_ROLES.map((role) => (
              <div key={role.title} className="bg-white rounded-2xl p-5 shadow-sm border border-[#e2e8f0] card-hover flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-[#1B3A6B] mb-1">{role.title}</h3>
                  <div className="flex gap-2">
                    <span className="bg-[#e8eef8] text-[#2a5298] text-xs px-2.5 py-1 rounded-full">{role.nsqf}</span>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: role.gap === 'Low' ? '#dcf5dc' : '#fffbeb',
                        color: role.gap === 'Low' ? '#138808' : '#d97706',
                      }}
                    >
                      {role.gap} {t('skillgap_gap_label', lang)}
                    </span>
                  </div>
                </div>
                <div className="text-center flex-shrink-0">
                  <div className="text-xl font-bold text-[#138808]">{role.match}%</div>
                  <div className="text-[10px] text-[#6b7280]">{t('skillgap_match_label', lang)}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate('pathways')}
            className="flex-1 bg-[#FF9933] hover:bg-[#e8851a] text-white py-4 rounded-xl text-base font-semibold transition-all"
          >
            {t('see_pathways', lang)}
          </button>
          <button
            onClick={() => navigate('opportunities')}
            className="flex-1 bg-white border border-[#1B3A6B] text-[#1B3A6B] hover:bg-[#f0f4fb] py-4 rounded-xl text-base font-semibold transition-all"
          >
            {t('find_opps', lang)}
          </button>
        </div>
      </div>
    </div>
  );
}
