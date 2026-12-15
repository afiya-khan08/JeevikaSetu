import { useState } from 'react';
import type { View } from '../App';
import { t } from '../i18n';

interface Props {
  navigate: (v: View) => void;
  lang: string;
}

const STATS = [
  { label: 'Beneficiaries Assessed', value: '8,24,731', change: '+12,400 this month', icon: '👥', color: '#1B3A6B', bg: '#e8eef8' },
  { label: 'Training Recommended', value: '5,18,209', change: '63% of assessed', icon: '📚', color: '#FF9933', bg: '#FFF3DC' },
  { label: 'Enrolled in Training', value: '3,12,847', change: '+8,200 this month', icon: '✏️', color: '#138808', bg: '#dcf5dc' },
  { label: 'Certifications Issued', value: '2,04,116', change: '65% completion rate', icon: '🏅', color: '#7c3aed', bg: '#f5f3ff' },
  { label: 'Employment / Enterprise', value: '1,76,430', change: '86% placement rate', icon: '💼', color: '#d97706', bg: '#fffbeb' },
  { label: 'Self-Employment', value: '68,210', change: '39% of placed', icon: '🏪', color: '#0891b2', bg: '#ecfeff' },
];

const REGIONAL_DEMAND = [
  { region: 'Uttar Pradesh', demand: 'Textiles & Apparel', score: 92, enrolled: 64200, pending: 18400 },
  { region: 'Bihar', demand: 'Construction & Infrastructure', score: 88, enrolled: 48100, pending: 22300 },
  { region: 'Rajasthan', demand: 'Handicrafts & Tourism', score: 84, enrolled: 36700, pending: 14800 },
  { region: 'Madhya Pradesh', demand: 'Agriculture Value Chain', score: 79, enrolled: 31200, pending: 19600 },
  { region: 'Odisha', demand: 'IT/Electronics Assembly', score: 73, enrolled: 28400, pending: 11200 },
  { region: 'Jharkhand', demand: 'Mining & Fabrication', score: 68, enrolled: 24100, pending: 16700 },
];

const TRENDS = [
  { month: 'Apr', assessed: 58000, enrolled: 34000, placed: 22000 },
  { month: 'May', assessed: 64000, enrolled: 38000, placed: 25000 },
  { month: 'Jun', assessed: 71000, enrolled: 42000, placed: 28000 },
  { month: 'Jul', assessed: 79000, enrolled: 47000, placed: 31000 },
  { month: 'Aug', assessed: 86000, enrolled: 52000, placed: 35000 },
  { month: 'Sep', assessed: 94000, enrolled: 57000, placed: 38000 },
];

const maxVal = Math.max(...TRENDS.map((t) => t.assessed));

const DROPOUT_REASONS = [
  { reason: 'Family obligations', pct: 28 },
  { reason: 'Distance to centre', pct: 22 },
  { reason: 'Financial constraints', pct: 18 },
  { reason: 'Course not matching interest', pct: 16 },
  { reason: 'Employment found mid-training', pct: 11 },
  { reason: 'Other', pct: 5 },
];

export default function AdminDashboard({ navigate, lang }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'regional' | 'trends' | 'beneficiaries'>('overview');

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12">
      {/* Admin header */}
      <div className="bg-[#0d1f3c] text-white py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-xl font-bold">{t('admin_title', lang)}</h1>
            <p className="text-[#93b4e8] text-xs mt-0.5">{t('admin_subtitle', lang)} · Last updated: 24 Sept 2024, 09:42</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('home')}
              className="px-3 py-1.5 bg-[#1B3A6B] hover:bg-[#2a5298] rounded text-xs font-medium transition-colors"
            >
              {t('admin_citizen_portal', lang)}
            </button>
            <div className="w-8 h-8 rounded-full bg-[#1B3A6B] flex items-center justify-center text-sm font-bold">A</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm border border-[#e2e8f0] card-hover">
              <div className="flex items-center justify-between mb-2">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                  style={{ backgroundColor: s.bg }}
                >
                  {s.icon}
                </div>
              </div>
              <div className="font-bold text-xl text-[#1a1a2e] font-serif leading-none mb-1">{s.value}</div>
              <div className="text-[11px] font-semibold text-[#4a5568] leading-tight mb-1">{s.label}</div>
              <div className="text-[10px] text-[#9ca3af]">{s.change}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex bg-white rounded-xl border border-[#e2e8f0] p-1 mb-6 gap-1 overflow-x-auto">
          {[
            { key: 'overview', label: t('admin_tab_overview', lang) },
            { key: 'regional', label: t('admin_tab_regional', lang) },
            { key: 'trends', label: t('admin_tab_trends', lang) },
            { key: 'beneficiaries', label: t('admin_tab_beneficiaries', lang) },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.key ? 'bg-[#1B3A6B] text-white' : 'text-[#4a5568] hover:text-[#1B3A6B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Pipeline funnel */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
              <h2 className="font-serif font-bold text-[#1B3A6B] mb-5">{t('admin_pipeline_title', lang)}</h2>
              {[
                { label: t('admin_pipeline_assessed', lang), value: 824731, pct: 100, color: '#1B3A6B' },
                { label: t('admin_pipeline_training', lang), value: 518209, pct: 63, color: '#2a5298' },
                { label: t('admin_pipeline_enrolled', lang), value: 312847, pct: 38, color: '#FF9933' },
                { label: t('admin_pipeline_certified', lang), value: 204116, pct: 25, color: '#138808' },
                { label: t('admin_pipeline_placed', lang), value: 176430, pct: 21, color: '#0a5c05' },
              ].map((row) => (
                <div key={row.label} className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-[#4a5568]">{row.label}</span>
                    <span className="font-bold text-[#1a1a2e]">{row.value.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="h-6 bg-[#f0f4fb] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full progress-fill flex items-center pl-3"
                      style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                    >
                      <span className="text-white text-xs font-bold">{row.pct}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pathway split */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
              <h2 className="font-serif font-bold text-[#1B3A6B] mb-5">{t('admin_placement_title', lang)}</h2>
              <div className="space-y-4">
                {[
                  { label: t('admin_salaried', lang), value: 108220, pct: 61, color: '#1B3A6B' },
                  { label: t('admin_self_emp', lang), value: 68210, pct: 39, color: '#FF9933' },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-[#4a5568]">{r.label}</span>
                      <span className="font-bold" style={{ color: r.color }}>{r.pct}%</span>
                    </div>
                    <div className="h-3 bg-[#f0f4fb] rounded-full">
                      <div className="h-full rounded-full" style={{ width: `${r.pct}%`, backgroundColor: r.color }} />
                    </div>
                    <div className="text-xs text-[#9ca3af] mt-1">{r.value.toLocaleString('en-IN')} {t('admin_beneficiaries_label', lang)}</div>
                  </div>
                ))}

                <div className="border-t border-[#f0f4fb] pt-4">
                  <h3 className="text-sm font-semibold text-[#4a5568] mb-3">{t('admin_dropout_title', lang)}</h3>
                  {DROPOUT_REASONS.map((d) => (
                    <div key={d.reason} className="flex items-center gap-2 mb-2">
                      <div className="flex-1">
                        <div className="flex justify-between text-xs mb-0.5">
                          <span className="text-[#4a5568]">{d.reason}</span>
                          <span className="font-semibold text-[#1a1a2e]">{d.pct}%</span>
                        </div>
                        <div className="h-1.5 bg-[#f0f4fb] rounded-full">
                          <div
                            className="h-full rounded-full bg-[#FF9933]"
                            style={{ width: `${d.pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'regional' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
            <h2 className="font-serif font-bold text-[#1B3A6B] mb-5">{t('admin_regional_title', lang)}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#f0f4fb]">
                    <th className="text-left py-3 text-xs font-bold text-[#9ca3af] uppercase tracking-wider">{t('admin_col_state', lang)}</th>
                    <th className="text-left py-3 text-xs font-bold text-[#9ca3af] uppercase tracking-wider">{t('admin_col_sector', lang)}</th>
                    <th className="text-center py-3 text-xs font-bold text-[#9ca3af] uppercase tracking-wider">{t('admin_col_demand_score', lang)}</th>
                    <th className="text-right py-3 text-xs font-bold text-[#9ca3af] uppercase tracking-wider">{t('admin_col_enrolled', lang)}</th>
                    <th className="text-right py-3 text-xs font-bold text-[#9ca3af] uppercase tracking-wider">{t('admin_col_pending', lang)}</th>
                    <th className="text-left py-3 text-xs font-bold text-[#9ca3af] uppercase tracking-wider">{t('admin_col_cap_gap', lang)}</th>
                  </tr>
                </thead>
                <tbody>
                  {REGIONAL_DEMAND.map((r, i) => {
                    const gap = Math.round((r.pending / (r.enrolled + r.pending)) * 100);
                    return (
                      <tr key={r.region} className={`border-b border-[#f9fafb] ${i % 2 === 0 ? '' : 'bg-[#fafbfc]'}`}>
                        <td className="py-3.5 font-medium text-[#1a1a2e]">{r.region}</td>
                        <td className="py-3.5 text-[#4a5568]">{r.demand}</td>
                        <td className="py-3.5">
                          <div className="flex items-center gap-2 justify-center">
                            <div className="w-20 h-2 bg-[#f0f4fb] rounded-full">
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${r.score}%`, backgroundColor: r.score > 85 ? '#138808' : r.score > 75 ? '#FF9933' : '#dc2626' }}
                              />
                            </div>
                            <span className="text-xs font-bold text-[#4a5568]">{r.score}</span>
                          </div>
                        </td>
                        <td className="py-3.5 text-right font-medium text-[#138808]">{r.enrolled.toLocaleString('en-IN')}</td>
                        <td className="py-3.5 text-right font-medium text-[#FF9933]">{r.pending.toLocaleString('en-IN')}</td>
                        <td className="py-3.5">
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                              gap > 35 ? 'bg-red-50 text-red-600' : gap > 25 ? 'bg-yellow-50 text-yellow-700' : 'bg-green-50 text-green-700'
                            }`}
                          >
                            {gap}% {t('admin_unserved', lang)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
            <h2 className="font-serif font-bold text-[#1B3A6B] mb-2">{t('admin_trends_title', lang)}</h2>
            <p className="text-sm text-[#6b7280] mb-6">{t('admin_trends_sub', lang)}</p>

            {/* Bar chart */}
            <div className="flex items-end gap-4 h-48 mb-3">
              {TRENDS.map((t) => (
                <div key={t.month} className="flex-1 flex flex-col items-center gap-1">
                  <div className="flex items-end gap-0.5 w-full justify-center" style={{ height: '160px' }}>
                    <div
                      className="flex-1 rounded-t-md bg-[#c5d0e8] transition-all"
                      style={{ height: `${(t.assessed / maxVal) * 160}px` }}
                      title={`Assessed: ${t.assessed.toLocaleString('en-IN')}`}
                    />
                    <div
                      className="flex-1 rounded-t-md bg-[#FF9933] transition-all"
                      style={{ height: `${(t.enrolled / maxVal) * 160}px` }}
                      title={`Enrolled: ${t.enrolled.toLocaleString('en-IN')}`}
                    />
                    <div
                      className="flex-1 rounded-t-md bg-[#138808] transition-all"
                      style={{ height: `${(t.placed / maxVal) * 160}px` }}
                      title={`Placed: ${t.placed.toLocaleString('en-IN')}`}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#6b7280]">{t.month}</span>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 text-xs mt-2">
              {[
                { color: '#c5d0e8', label: t('admin_legend_assessed', lang) },
                { color: '#FF9933', label: t('admin_legend_enrolled', lang) },
                { color: '#138808', label: t('admin_legend_placed', lang) },
              ].map((l) => (
                <span key={l.label} className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: l.color }}></span>
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'beneficiaries' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif font-bold text-[#1B3A6B]">{t('admin_bene_title', lang)}</h2>
              <span className="text-xs bg-[#f0f4fb] text-[#4a5568] px-3 py-1 rounded-full">{t('admin_anonymized', lang)}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#f0f4fb]">
                    {[t('admin_col_id', lang), t('admin_col_state', lang), t('admin_col_sector', lang), t('admin_col_nsqf', lang), t('admin_col_status', lang), t('admin_col_income', lang), t('admin_col_months', lang)].map((h) => (
                      <th key={h} className="text-left py-3 text-xs font-bold text-[#9ca3af] uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: 'BEN-001847', state: 'UP', sector: 'Textiles', nsqf: 'L4', status: 'Placed', income: '+₹12,400', months: 6, statusColor: '#138808', statusBg: '#dcf5dc' },
                    { id: 'BEN-002391', state: 'Bihar', sector: 'Construction', nsqf: 'L3', status: 'Training', income: 'Ongoing', months: 3, statusColor: '#FF9933', statusBg: '#FFF3DC' },
                    { id: 'BEN-003104', state: 'Rajasthan', sector: 'Handicraft', nsqf: 'L4', status: 'Enterprise', income: '+₹18,000', months: 8, statusColor: '#0891b2', statusBg: '#ecfeff' },
                    { id: 'BEN-004782', state: 'MP', sector: 'Agri-value', nsqf: 'L3', status: 'Certified', income: 'Seeking', months: 5, statusColor: '#7c3aed', statusBg: '#f5f3ff' },
                    { id: 'BEN-005219', state: 'Odisha', sector: 'Electronics', nsqf: 'L4', status: 'Placed', income: '+₹9,800', months: 7, statusColor: '#138808', statusBg: '#dcf5dc' },
                    { id: 'BEN-006033', state: 'Jharkhand', sector: 'Mining', nsqf: 'L3', status: 'Dropped', income: '—', months: 2, statusColor: '#dc2626', statusBg: '#fef2f2' },
                  ].map((b, i) => (
                    <tr key={b.id} className={`border-b border-[#f9fafb] ${i % 2 === 0 ? '' : 'bg-[#fafbfc]'}`}>
                      <td className="py-3 font-mono text-xs text-[#6b7280]">{b.id}</td>
                      <td className="py-3 font-medium text-[#4a5568]">{b.state}</td>
                      <td className="py-3 text-[#4a5568]">{b.sector}</td>
                      <td className="py-3">
                        <span className="bg-[#e8eef8] text-[#2a5298] text-xs px-2 py-0.5 rounded-full">{b.nsqf}</span>
                      </td>
                      <td className="py-3">
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{ backgroundColor: b.statusBg, color: b.statusColor }}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="py-3 font-semibold text-[#1a1a2e]">{b.income}</td>
                      <td className="py-3 text-[#6b7280]">{b.months}m</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
