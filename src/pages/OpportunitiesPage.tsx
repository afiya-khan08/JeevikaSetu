import { useState } from 'react';
import type { View } from '../App';
import { t } from '../i18n';

interface Props {
  navigate: (v: View) => void;
  lang: string;
  appliedOpps: Set<number>;
  toggleApply: (id: number) => void;
}

const OPPORTUNITIES = [
  {
    id: 1,
    type: 'Training Centre',
    name: 'PMKVY Training Centre — Varanasi East',
    address: 'Near Sigra Chowk, Varanasi',
    distance: '2.3 km',
    course: 'Textile Production Supervisor',
    nsqf: 'Level 4',
    duration: '3 months',
    seats: 8,
    start: 'Oct 15, 2024',
    stipend: '₹1,000/month',
    free: true,
    icon: '🏫',
    color: '#1B3A6B',
    bg: '#e8eef8',
    mapPos: { x: '30%', y: '38%' },
  },
  {
    id: 2,
    type: 'Training Centre',
    name: 'ITI Varanasi — Textile Wing',
    address: 'Orderly Bazar, Varanasi',
    distance: '4.1 km',
    course: 'Handloom Artisan Trainer (ToT)',
    nsqf: 'Level 3',
    duration: '6 weeks',
    seats: 15,
    start: 'Nov 1, 2024',
    stipend: '₹800/month',
    free: true,
    icon: '🏫',
    color: '#138808',
    bg: '#dcf5dc',
    mapPos: { x: '20%', y: '28%' },
  },
  {
    id: 3,
    type: 'Job Opening',
    name: 'Varanasi Silk House Pvt. Ltd.',
    address: 'Shivpur Industrial Area, Varanasi',
    distance: '5.8 km',
    course: 'Quality Supervisor — Handloom Division',
    nsqf: 'Level 4',
    duration: 'Full-time',
    seats: 3,
    start: 'Immediate',
    stipend: '₹18,000–24,000/month',
    free: false,
    icon: '💼',
    color: '#FF9933',
    bg: '#FFF3DC',
    mapPos: { x: '72%', y: '26%' },
  },
  {
    id: 4,
    type: 'Apprenticeship',
    name: 'Banaras Brocades & Sarees',
    address: 'Madanpura, Varanasi',
    distance: '3.5 km',
    course: 'Design Apprentice (CAD + Handloom)',
    nsqf: 'Level 4',
    duration: '1 year',
    seats: 5,
    start: 'Oct 20, 2024',
    stipend: '₹8,000/month',
    free: false,
    icon: '📚',
    color: '#7c3aed',
    bg: '#f5f3ff',
    mapPos: { x: '40%', y: '62%' },
  },
  {
    id: 5,
    type: 'Enterprise Support',
    name: 'RSETI Varanasi — Artisan Enterprise Program',
    address: 'Nadesar, Varanasi',
    distance: '6.2 km',
    course: 'Handloom Enterprise Setup + MUDRA Loan',
    nsqf: 'Level 5',
    duration: '2 weeks + 6 months mentoring',
    seats: 20,
    start: 'Oct 25, 2024',
    stipend: 'MUDRA loan up to ₹10L',
    free: true,
    icon: '🏪',
    color: '#d97706',
    bg: '#fffbeb',
    mapPos: { x: '16%', y: '68%' },
  },
];

const TYPE_FILTERS = ['All', 'Training Centre', 'Job Opening', 'Apprenticeship', 'Enterprise Support'];

const typeColorMap: Record<string, string> = {
  'Training Centre': '#2a5298',
  'Job Opening': '#d97706',
  'Apprenticeship': '#6d28d9',
  'Enterprise Support': '#059669',
};

const typeMarkerColor: Record<string, string> = {
  'Training Centre': '#2563eb',
  'Job Opening': '#d97706',
  'Apprenticeship': '#7c3aed',
  'Enterprise Support': '#059669',
};

const typeShort: Record<string, string> = {
  'Training Centre': 'T',
  'Job Opening': 'J',
  'Apprenticeship': 'A',
  'Enterprise Support': 'E',
};

export default function OpportunitiesPage({ navigate, lang, appliedOpps, toggleApply }: Props) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [savedOpps, setSavedOpps] = useState<Set<number>>(new Set());
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [selectedMapOpp, setSelectedMapOpp] = useState<number | null>(null);
  const [directionMsg, setDirectionMsg] = useState<number | null>(null);
  const [confirmingId, setConfirmingId] = useState<number | null>(null);
  const [appliedMsg, setAppliedMsg] = useState<number | null>(null);

  const filtered = OPPORTUNITIES.filter((o) => activeFilter === 'All' || o.type === activeFilter);

  function toggleSave(id: number) {
    setSavedOpps(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function handleDirection(opp: typeof OPPORTUNITIES[0]) {
    setDirectionMsg(opp.id);
    setTimeout(() => setDirectionMsg(null), 3000);
  }

  function handleApplyConfirm(id: number) {
    toggleApply(id);
    setConfirmingId(null);
    setAppliedMsg(id);
    setTimeout(() => setAppliedMsg(null), 3500);
  }

  const selectedOpp = selectedMapOpp ? OPPORTUNITIES.find(o => o.id === selectedMapOpp) : null;

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12">
      <div className="max-w-3xl mx-auto px-4 pt-8">

        <button
          onClick={() => navigate('pathways')}
          className="mb-4 text-sm text-[#4a5568] hover:text-[#1B3A6B] transition-colors flex items-center gap-1"
        >
          {t('back', lang)}
        </button>

        {/* Header */}
        <div className="flex items-start justify-between mb-4 gap-4">
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#1B3A6B] mb-1">
              Opportunities Near You
            </h1>
            <p className="text-sm text-[#4a5568]">
              📍 Varanasi, UP · Within 10 km · Showing {filtered.length} results
            </p>
            {savedOpps.size > 0 && (
              <p className="text-xs text-[#2a5298] mt-0.5 font-medium">
                ♥ {savedOpps.size} saved
              </p>
            )}
          </div>
          {/* View toggle */}
          <div className="flex bg-white border border-[#e2e8f0] rounded-xl p-1 gap-1 flex-shrink-0">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'list' ? 'bg-[#1B3A6B] text-white' : 'text-[#4a5568] hover:bg-[#f0f4fb]'
              }`}
            >
              ≡ List
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'map' ? 'bg-[#1B3A6B] text-white' : 'text-[#4a5568] hover:bg-[#f0f4fb]'
              }`}
            >
              🗺 Map
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                activeFilter === f
                  ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]'
                  : 'bg-white text-[#4a5568] border-[#e2e8f0] hover:border-[#1B3A6B]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Map view */}
        {viewMode === 'map' && (
          <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm mb-5 overflow-hidden">
            <div className="relative overflow-hidden" style={{ height: 280 }}>
              <svg viewBox="0 0 500 280" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
                <rect width="500" height="280" fill="#dde8f5" />
                <rect x="0" y="0" width="500" height="80" fill="#ccd9ee" opacity="0.5" />
                <rect x="0" y="220" width="500" height="60" fill="#c8d5eb" opacity="0.5" />
                <path d="M0,185 Q80,172 160,178 Q240,185 310,178 Q380,172 500,180" stroke="#6baed6" strokeWidth="20" fill="none" opacity="0.45" />
                <path d="M0,184 Q80,171 160,177 Q240,184 310,177 Q380,171 500,179" stroke="#9ecae1" strokeWidth="6" fill="none" opacity="0.6" />
                <text x="240" y="183" fill="#3182bd" fontSize="9" textAnchor="middle" opacity="0.8" fontStyle="italic" fontFamily="serif">Ganga</text>
                <line x1="0" y1="140" x2="500" y2="140" stroke="#adb8cc" strokeWidth="4" />
                <line x1="0" y1="140" x2="500" y2="140" stroke="#c8d0e0" strokeWidth="1.5" />
                <text x="460" y="136" fill="#8a99b5" fontSize="7">NH 19</text>
                <line x1="250" y1="0" x2="250" y2="175" stroke="#adb8cc" strokeWidth="3" />
                <line x1="250" y1="0" x2="250" y2="175" stroke="#c8d0e0" strokeWidth="1" />
                <line x1="0" y1="90" x2="350" y2="90" stroke="#bcc6d8" strokeWidth="2" opacity="0.8" />
                <line x1="110" y1="0" x2="110" y2="165" stroke="#bcc6d8" strokeWidth="2" opacity="0.8" />
                <line x1="380" y1="20" x2="380" y2="165" stroke="#bcc6d8" strokeWidth="2" opacity="0.8" />
                <line x1="0" y1="230" x2="500" y2="230" stroke="#bcc6d8" strokeWidth="1.5" opacity="0.6" />
                <line x1="110" y1="90" x2="250" y2="140" stroke="#bcc6d8" strokeWidth="1.5" opacity="0.6" />
                <line x1="250" y1="140" x2="380" y2="90" stroke="#bcc6d8" strokeWidth="1.5" opacity="0.6" />
                <text x="55" y="78" fill="#4a5f7c" fontSize="9" fontWeight="500">Sigra</text>
                <text x="170" y="68" fill="#4a5f7c" fontSize="9">Madanpura</text>
                <text x="390" y="68" fill="#4a5f7c" fontSize="9">Shivpur</text>
                <text x="28" y="215" fill="#4a5f7c" fontSize="9">Nadesar</text>
                <text x="370" y="218" fill="#4a5f7c" fontSize="8.5">Orderly Bazar</text>
                <text x="180" y="258" fill="#4a6080" fontSize="8">Lanka</text>
                <text x="360" y="258" fill="#4a6080" fontSize="8">Assi</text>
                <circle cx="250" cy="140" r="65" stroke="#2563eb" strokeWidth="0.8" fill="none" strokeDasharray="4,4" opacity="0.3" />
                <text x="313" y="90" fill="#2563eb" fontSize="7" opacity="0.5">~5 km</text>
                {OPPORTUNITIES.map((opp) => {
                  const x = parseFloat(opp.mapPos.x) / 100 * 500;
                  const y = parseFloat(opp.mapPos.y) / 100 * 280;
                  return (
                    <line key={opp.id} x1="250" y1="140" x2={x} y2={y}
                      stroke={typeMarkerColor[opp.type]} strokeWidth="1.2" strokeDasharray="5,4" opacity="0.4" />
                  );
                })}
                {OPPORTUNITIES.map((opp) => {
                  const x = parseFloat(opp.mapPos.x) / 100 * 500;
                  const y = parseFloat(opp.mapPos.y) / 100 * 280;
                  const isSelected = selectedMapOpp === opp.id;
                  return (
                    <g key={opp.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedMapOpp(isSelected ? null : opp.id)}>
                      <circle cx={x} cy={y} r={isSelected ? 17 : 13} fill={typeMarkerColor[opp.type]} opacity={isSelected ? 1 : 0.9} />
                      <circle cx={x} cy={y} r={isSelected ? 17 : 13} fill="none" stroke="white" strokeWidth={isSelected ? 2.5 : 1.5} />
                      <text x={x} y={y + 5} fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">{typeShort[opp.type]}</text>
                      <rect x={x - 14} y={y + (isSelected ? 20 : 16)} width="28" height="11" rx="5.5" fill="rgba(255,255,255,0.92)" />
                      <text x={x} y={y + (isSelected ? 29 : 25)} fill="#1B3A6B" fontSize="7" textAnchor="middle" fontWeight="600">{opp.distance}</text>
                    </g>
                  );
                })}
                <circle cx="250" cy="140" r="15" fill="#FF9933" opacity="0.2" />
                <circle cx="250" cy="140" r="9" fill="#FF9933" opacity="0.95" />
                <circle cx="250" cy="140" r="9" fill="none" stroke="white" strokeWidth="2.5" />
                <circle cx="250" cy="140" r="3" fill="white" />
                <rect x="214" y="152" width="72" height="13" rx="6.5" fill="rgba(27,58,107,0.75)" />
                <text x="250" y="162" fill="white" fontSize="7.5" textAnchor="middle" fontWeight="500">📍 You are here</text>
              </svg>

              {selectedOpp && (
                <div className="absolute bottom-2 left-2 right-2 bg-white rounded-xl shadow-lg border border-[#e2e8f0] p-3 fade-in-up">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: typeColorMap[selectedOpp.type] }}>
                        {selectedOpp.type}
                      </span>
                      <div className="font-semibold text-[#1B3A6B] text-sm leading-tight mt-0.5">{selectedOpp.name}</div>
                      <div className="text-xs text-[#6b7280] mt-0.5">{selectedOpp.course} · {selectedOpp.distance}</div>
                      <div className="text-xs font-medium text-[#138808] mt-0.5">{selectedOpp.stipend}</div>
                    </div>
                    <div className="flex flex-col gap-1.5 flex-shrink-0">
                      <button
                        onClick={() => toggleSave(selectedOpp.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                          savedOpps.has(selectedOpp.id) ? 'bg-[#FF9933] text-white' : 'bg-[#f0f4fb] text-[#2a5298] hover:bg-[#e2e8f0]'
                        }`}
                      >
                        {savedOpps.has(selectedOpp.id) ? t('saved_opp', lang) : t('save_opp', lang)}
                      </button>
                      <button
                        onClick={() => handleDirection(selectedOpp)}
                        className="px-3 py-1 bg-[#1B3A6B] text-white rounded-lg text-xs font-semibold hover:bg-[#2a5298] transition-colors"
                      >
                        {t('directions', lang)}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 flex flex-wrap gap-3 text-xs border-t border-[#f0f4fb] bg-[#fafbfc]">
              {Object.entries(typeMarkerColor).map(([type, color]) => (
                <span key={type} className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold" style={{ backgroundColor: color }}>
                    {typeShort[type]}
                  </span>
                  <span className="text-[#4a5568]">{type}</span>
                </span>
              ))}
              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full bg-[#FF9933] border-2 border-white shadow inline-block"></span>
                <span className="text-[#4a5568]">You</span>
              </span>
            </div>
          </div>
        )}

        {/* Directions toast */}
        {directionMsg !== null && (
          <div className="bg-[#1B3A6B] text-white rounded-xl px-4 py-3 mb-4 text-sm font-medium flex items-center gap-2 fade-in-up">
            <span>🗺️</span>
            Opening directions to {OPPORTUNITIES.find(o => o.id === directionMsg)?.name}…
            <span className="text-[#93b4e8] text-xs ml-auto">In prototype — maps integration coming soon</span>
          </div>
        )}

        {/* Application success toast */}
        {appliedMsg !== null && (
          <div className="bg-[#dcf5dc] border border-[#138808] text-[#0a5c05] rounded-xl px-4 py-3 mb-4 text-sm font-medium flex items-center gap-2 fade-in-up">
            {t('application_sent', lang)}
          </div>
        )}

        {/* List */}
        <div className="space-y-4 mb-6">
          {filtered.map((opp) => (
            <div key={opp.id} className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden card-hover">
              <div className="p-5">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ backgroundColor: opp.bg }}
                  >
                    {opp.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: typeColorMap[opp.type] || '#4a5568' }}>
                          {opp.type}
                        </span>
                        <h3 className="font-semibold text-[#1B3A6B] text-sm leading-tight mt-0.5">{opp.name}</h3>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {savedOpps.has(opp.id) && (
                          <span className="text-[10px] bg-[#FFF3DC] text-[#d97706] px-2 py-0.5 rounded-full font-bold">♥ Saved</span>
                        )}
                        {appliedOpps.has(opp.id) && (
                          <span className="text-[10px] bg-[#dcf5dc] text-[#138808] px-2 py-0.5 rounded-full font-bold">✓ Applied</span>
                        )}
                        <span className="text-xs text-[#6b7280]">📍 {opp.distance}</span>
                      </div>
                    </div>
                    <p className="text-xs text-[#6b7280] mb-2">{opp.address}</p>

                    <div className="rounded-lg px-3 py-2 mb-3" style={{ backgroundColor: opp.bg }}>
                      <div className="font-medium text-sm" style={{ color: opp.color }}>{opp.course}</div>
                      <div className="text-xs text-[#4a5568] mt-0.5 flex flex-wrap gap-2">
                        <span>{opp.nsqf}</span>
                        <span>·</span>
                        <span>{opp.duration}</span>
                        <span>·</span>
                        <span>Starts {opp.start}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="flex items-center gap-1">💰 <strong>{opp.stipend}</strong></span>
                        {opp.free && (
                          <span className="bg-[#dcf5dc] text-[#138808] px-2 py-0.5 rounded-full font-medium">Free</span>
                        )}
                        <span className="text-[#9ca3af]">{opp.seats} seats</span>
                      </div>
                      <button
                        onClick={() => setExpandedId(expandedId === opp.id ? null : opp.id)}
                        className="text-xs text-[#2a5298] hover:underline"
                      >
                        {expandedId === opp.id ? t('hide_details', lang) : t('view_details', lang)}
                      </button>
                    </div>

                    {expandedId === opp.id && (
                      <div className="mt-3 pt-3 border-t border-[#f0f4fb] space-y-1.5 fade-in-up">
                        <div className="text-xs text-[#4a5568]"><strong className="text-[#1B3A6B]">Type:</strong> {opp.type}</div>
                        <div className="text-xs text-[#4a5568]"><strong className="text-[#1B3A6B]">Role / Course:</strong> {opp.course} · {opp.nsqf}</div>
                        <div className="text-xs text-[#4a5568]"><strong className="text-[#1B3A6B]">Duration:</strong> {opp.duration}</div>
                        <div className="text-xs text-[#4a5568]"><strong className="text-[#1B3A6B]">Starts:</strong> {opp.start}</div>
                        <div className="text-xs text-[#4a5568]"><strong className="text-[#1B3A6B]">Stipend / Salary:</strong> {opp.stipend}</div>
                        <div className="text-xs text-[#4a5568]"><strong className="text-[#1B3A6B]">Distance:</strong> {opp.distance} from your location</div>
                        <div className="text-xs text-[#4a5568]"><strong className="text-[#1B3A6B]">Seats available:</strong> {opp.seats}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Confirmation panel */}
              {confirmingId === opp.id && !appliedOpps.has(opp.id) && (
                <div className="border-t border-[#FFF3DC] px-5 py-3 bg-[#fffbf5] fade-in-up">
                  <p className="text-sm text-[#7c4a03] font-medium mb-2">
                    {t('confirm_msg', lang)}: <strong>{opp.name}</strong>?
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApplyConfirm(opp.id)}
                      className="flex-1 bg-[#138808] text-white py-2 rounded-lg text-xs font-semibold hover:bg-[#0a5c05] transition-colors"
                    >
                      {t('confirm_apply', lang)}
                    </button>
                    <button
                      onClick={() => setConfirmingId(null)}
                      className="px-4 py-2 border border-[#e2e8f0] text-[#4a5568] rounded-lg text-xs hover:bg-[#f0f4fb] transition-colors"
                    >
                      {t('cancel_apply', lang)}
                    </button>
                  </div>
                </div>
              )}

              {/* Action bar */}
              <div className="border-t border-[#f0f4fb] px-5 py-3 flex gap-2 bg-[#fafbfc]">
                {appliedOpps.has(opp.id) ? (
                  <div className="flex-1 bg-[#dcf5dc] border border-[#138808] border-opacity-40 text-[#0a5c05] py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5">
                    {t('applied', lang)}
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmingId(confirmingId === opp.id ? null : opp.id)}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      confirmingId === opp.id
                        ? 'bg-[#f0f4fb] text-[#4a5568]'
                        : 'bg-[#1B3A6B] hover:bg-[#2a5298] text-white'
                    }`}
                  >
                    {confirmingId === opp.id ? '↑ Cancel' : t('apply_enroll', lang)}
                  </button>
                )}
                <button
                  onClick={() => toggleSave(opp.id)}
                  className={`px-4 py-2 border rounded-lg text-xs font-semibold transition-colors ${
                    savedOpps.has(opp.id)
                      ? 'bg-[#FF9933] border-[#FF9933] text-white'
                      : 'border-[#e2e8f0] text-[#4a5568] hover:bg-white hover:border-[#1B3A6B]'
                  }`}
                >
                  {savedOpps.has(opp.id) ? t('saved_opp', lang) : t('save_opp', lang)}
                </button>
                <button
                  onClick={() => handleDirection(opp)}
                  className="px-4 py-2 border border-[#e2e8f0] rounded-lg text-xs text-[#4a5568] hover:bg-white hover:border-[#1B3A6B] transition-colors"
                >
                  {t('directions', lang)}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Saved opportunities section */}
        {savedOpps.size > 0 && (
          <div className="bg-[#FFF3DC] rounded-2xl p-4 border border-[#FF9933] border-opacity-30 mb-6">
            <h3 className="font-semibold text-[#7c4a03] mb-2 text-sm flex items-center gap-2">
              ♥ Saved Opportunities ({savedOpps.size})
            </h3>
            <div className="space-y-1.5">
              {OPPORTUNITIES.filter(o => savedOpps.has(o.id)).map(o => (
                <div key={o.id} className="flex items-center justify-between text-xs bg-white rounded-lg px-3 py-2">
                  <span className="text-[#1B3A6B] font-medium">{o.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#6b7280]">{o.distance}</span>
                    <button onClick={() => toggleSave(o.id)} className="text-red-400 hover:text-red-600 transition-colors">✕</button>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#92600a] mt-2">Saved opportunities are stored in your profile.</p>
          </div>
        )}

        <button
          onClick={() => navigate('roadmap')}
          className="w-full bg-[#FF9933] hover:bg-[#e8851a] text-white py-4 rounded-xl text-base font-semibold transition-all"
        >
          Plan My Complete Livelihood Roadmap →
        </button>
      </div>
    </div>
  );
}
