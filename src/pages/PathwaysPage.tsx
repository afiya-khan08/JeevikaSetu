import { useState } from 'react';
import type { View } from '../App';
import { t } from '../i18n';
import { PATHWAYS } from '../data/pathways';

interface Props {
  navigate: (v: View) => void;
  lang: string;
  setSelectedPathwayId: (id: number | null) => void;
}

// type labels are now resolved via t() in the component

const typeBg: Record<string, string> = {
  job: '#e8eef8',
  enterprise: '#FFF3DC',
  apprenticeship: '#f5f3ff',
};

const typeColor: Record<string, string> = {
  job: '#2a5298',
  enterprise: '#7c4a03',
  apprenticeship: '#6d28d9',
};

export default function PathwaysPage({ navigate, lang, setSelectedPathwayId }: Props) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'job' | 'enterprise' | 'apprenticeship'>('all');
  const [expanded, setExpanded] = useState<number | null>(1);

  const filtered = PATHWAYS.filter((p) => activeFilter === 'all' || p.pathway_type === activeFilter);

  function handleViewRoadmap(pathwayId: number) {
    setSelectedPathwayId(pathwayId);
    navigate('roadmap');
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12">
      <div className="max-w-3xl mx-auto px-4 pt-8">

        <button
          onClick={() => navigate('skillgap')}
          className="mb-4 text-sm text-[#4a5568] hover:text-[#1B3A6B] transition-colors flex items-center gap-1"
        >
          {t('back', lang)}
        </button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="font-serif text-2xl font-bold text-[#1B3A6B] mb-2">
            {t('pathways_heading', lang) || 'Recommended Pathways for You'}
          </h1>
          <p className="text-sm text-[#4a5568]">
            Based on your Handloom Weaver profile · Varanasi, UP · Self-employment preferred
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {[
            { key: 'all', label: t('pathway_filter_all', lang) },
            { key: 'job', label: t('pathway_filter_employment', lang) },
            { key: 'enterprise', label: t('pathway_filter_enterprise', lang) },
            { key: 'apprenticeship', label: t('pathway_filter_apprenticeship', lang) },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key as typeof activeFilter)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeFilter === f.key
                  ? 'bg-[#1B3A6B] text-white shadow-sm'
                  : 'bg-white text-[#4a5568] border border-[#e2e8f0] hover:border-[#1B3A6B]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Pathway cards */}
        <div className="space-y-4 mb-6">
          {filtered.map((p, idx) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden"
            >
              {/* Card header */}
              <button
                onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                className="w-full text-left"
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ backgroundColor: p.bg }}
                    >
                      {p.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          {idx === 0 && (
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#FF9933] mb-1">
                              {t('best_match', lang)}
                            </div>
                          )}
                          <h3 className="font-serif font-bold text-[#1B3A6B] text-base leading-tight">{p.title}</h3>
                          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                            <span className="text-xs bg-[#f0f4fb] text-[#4a5568] px-2 py-0.5 rounded-full">{p.nsqf}</span>
                            <span
                              className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ backgroundColor: typeBg[p.pathway_type], color: typeColor[p.pathway_type] }}
                            >
                              {p.pathway_type === 'job' ? t('pathway_employment', lang) : p.pathway_type === 'enterprise' ? t('pathway_self_emp', lang) : t('pathway_apprenticeship', lang)}
                            </span>
                          </div>
                        </div>
                        <div className="text-center flex-shrink-0">
                          <div
                            className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-base leading-tight"
                            style={{
                              border: `3px solid ${p.color}`,
                              backgroundColor: p.bg,
                              color: p.color,
                            }}
                          >
                            {p.match}%
                          </div>
                          <div className="text-[9px] font-semibold mt-1" style={{ color: p.color }}>{t('pathway_match', lang)}</div>
                          <div className="text-[9px] text-[#9ca3af] mt-0.5 max-w-[60px] leading-tight">
                            {p.competencies.matched} of {p.competencies.total} competencies
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#6b7280]">
                        <span>💰 {p.salary}</span>
                        <span>⏱ {p.duration}</span>
                        <span className="text-[9px] text-[#b0b8c8] italic">{t('pathway_illus', lang)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* Expanded details */}
              {expanded === p.id && (
                <div className="border-t border-[#f0f4fb] px-5 pb-5 pt-4 fade-in-up">
                  {/* Why this matches */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af]">
                        {t('pathway_why_match', lang)}
                      </h4>
                      <span className="text-[9px] text-[#9ca3af] bg-[#f0f4fb] px-2 py-0.5 rounded-full">
                        {t('pathway_skills_exp', lang)}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {p.why.map((reason, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-[#4a5568]">
                          <span className="text-[#138808] font-bold mt-0.5 flex-shrink-0">✓</span>
                          <span>{reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Training */}
                  <div
                    className="rounded-xl p-3 mb-4"
                    style={{ backgroundColor: p.bg }}
                  >
                    <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: p.color }}>
                      {t('pathway_recommended_training', lang)}
                    </div>
                    <p className="text-sm font-medium text-[#1a1a2e]">{p.training}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-[#6b7280]">{p.placements}</p>
                      <span className="text-[9px] text-[#9ca3af] italic">Illustrative data</span>
                    </div>
                  </div>

                  {/* Action */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate('opportunities')}
                      className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                      style={{ backgroundColor: p.color }}
                    >
                      {t('find_training', lang)}
                    </button>
                    <button
                      onClick={() => handleViewRoadmap(p.id)}
                      className="px-4 py-3 rounded-xl text-sm font-medium border border-[#e2e8f0] text-[#4a5568] hover:bg-[#f0f4fb] transition-colors"
                    >
                      {t('view_roadmap', lang)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Traditional skill note */}
        <div className="bg-[#FFF3DC] border border-[#FF9933] border-opacity-40 rounded-2xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🏺</span>
            <div>
              <h3 className="font-semibold text-[#7c4a03] mb-1">{t('pathway_traditional_title', lang)}</h3>
              <p className="text-sm text-[#92600a] leading-relaxed">
                Your Banarasi silk weaving is a <strong>Geographical Indication (GI) protected craft</strong> and qualifies as
                a formal NSQF competency. You can get it formally recognized as a Prior Learning Certificate,
                skipping up to 3 months of training.
              </p>
              <button className="mt-2 text-sm font-semibold text-[#FF9933] hover:underline">
                {t('pathway_rpl_link', lang)}
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => { setSelectedPathwayId(1); navigate('roadmap'); }}
          className="w-full bg-[#1B3A6B] hover:bg-[#2a5298] text-white py-4 rounded-xl text-base font-semibold transition-all"
        >
          {t('pathway_view_full_roadmap', lang)}
        </button>
      </div>
    </div>
  );
}
