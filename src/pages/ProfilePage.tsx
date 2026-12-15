import { useState } from 'react';
import type { View } from '../App';
import { t } from '../i18n';

interface Props {
  navigate: (v: View) => void;
  lang: string;
}

const initialProfile = {
  name: 'Savita Kumari',
  age: '34',
  gender: 'Female',
  location: 'Varanasi, Uttar Pradesh',
  preferred_location: 'Within 10 km',
  education: 'Secondary (Class 10)',
  traditional_occupation: 'Weaving / Textile craft',
  current_work: 'Homemaker seeking income',
  experience_years: '8',
  experience_desc: 'Handloom weaving (Banarasi silk), embroidery, natural dyeing. Helped father in his loom workshop for 3 years before marriage.',
  skills: ['Handloom Operation', 'Pattern Design', 'Natural Dyeing', 'Zari Work', 'Quality Inspection'],
  skills_to_learn: ['Computer-Aided Design (CAD)', 'Business / Enterprise skills'],
  interests: ['Textile Design', 'Training Others', 'Starting Own Enterprise'],
  employment_pref: 'Self-employment / Enterprise',
  travel_range: 'Within 10 km',
  restrictions: 'Prefer nearby work — caring for two children',
  career_history: 'Worked as a handloom weaver from age 18 to 26. Learnt weaving from father (traditional Banarasi silk craft). Also did seasonal agricultural work. Left formal work after marriage; continued weaving at home.',
  phone: '98XXX-XXXXX',
  language: 'Hindi',
};

type Profile = typeof initialProfile;

export default function ProfilePage({ navigate, lang }: Props) {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [editing, setEditing] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [addingSkill, setAddingSkill] = useState(false);
  const [confirmedSkills, setConfirmedSkills] = useState<Set<string>>(new Set());
  const [editingSkill, setEditingSkill] = useState<string | null>(null);
  const [editSkillValue, setEditSkillValue] = useState('');

  function handleSaveField(field: string, value: string) {
    setProfile({ ...profile, [field]: value });
    setEditing(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function removeSkill(skill: string) {
    setProfile({ ...profile, skills: profile.skills.filter(s => s !== skill) });
  }

  function addSkill() {
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      setProfile({ ...profile, skills: [...profile.skills, newSkill.trim()] });
      setNewSkill('');
      setAddingSkill(false);
    }
  }

  function EditableField({ field, label, value, multiline = false }: { field: string; label: string; value: string; multiline?: boolean }) {
    const [local, setLocal] = useState(value);
    return (
      <div className="group">
        <label className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider block mb-1">{label}</label>
        {editing === field ? (
          <div className="space-y-2">
            {multiline ? (
              <textarea
                value={local}
                onChange={(e) => setLocal(e.target.value)}
                rows={3}
                className="w-full border border-[#1B3A6B] rounded-lg px-3 py-2 text-sm text-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-[#FF9933] resize-none"
                autoFocus
              />
            ) : (
              <input
                value={local}
                onChange={(e) => setLocal(e.target.value)}
                className="w-full border border-[#1B3A6B] rounded-lg px-3 py-2 text-sm text-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                autoFocus
              />
            )}
            <div className="flex gap-2">
              <button
                onClick={() => handleSaveField(field, local)}
                className="px-4 py-1.5 bg-[#138808] text-white rounded-lg text-sm font-semibold"
              >
                Save
              </button>
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-1.5 bg-[#f0f4fb] text-[#4a5568] rounded-lg text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-start justify-between gap-2">
            <span className="text-sm text-[#1a1a2e] font-medium leading-relaxed flex-1">{value || '—'}</span>
            <button
              onClick={() => { setEditing(field); }}
              className="opacity-0 group-hover:opacity-100 text-xs text-[#2a5298] hover:underline transition-opacity flex-shrink-0"
            >
              Edit
            </button>
          </div>
        )}
      </div>
    );
  }

  function SelectField({ field, label, value, options }: { field: string; label: string; value: string; options: string[] }) {
    return (
      <div className="group">
        <label className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider block mb-1">{label}</label>
        {editing === field ? (
          <div className="space-y-2">
            <select
              defaultValue={value}
              onChange={e => handleSaveField(field, e.target.value)}
              className="w-full border border-[#1B3A6B] rounded-lg px-3 py-2 text-sm text-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
              autoFocus
            >
              {options.map(o => <option key={o}>{o}</option>)}
            </select>
            <button onClick={() => setEditing(null)} className="px-3 py-1.5 bg-[#f0f4fb] text-[#4a5568] rounded-lg text-xs">Cancel</button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#1a1a2e] font-medium">{value}</span>
            <button onClick={() => setEditing(field)} className="opacity-0 group-hover:opacity-100 text-xs text-[#2a5298] hover:underline transition-opacity">Edit</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-12">
      <div className="max-w-3xl mx-auto px-4 pt-8">

        {/* Back button */}
        <button
          onClick={() => navigate('voice')}
          className="mb-4 text-sm text-[#4a5568] hover:text-[#1B3A6B] transition-colors flex items-center gap-1"
        >
          {t('back', lang)}
        </button>

        {/* AI banner */}
        <div className="bg-[#FFF3DC] border border-[#FF9933] border-opacity-40 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <div className="text-2xl">✨</div>
          <div>
            <p className="text-sm font-semibold text-[#7c4a03] mb-0.5">Your profile was built from your voice responses.</p>
            <p className="text-sm text-[#92600a]">Review and correct anything that doesn't look right. Hover over any field to edit it. Changes are saved automatically.</p>
          </div>
        </div>

        {saved && (
          <div className="bg-[#dcf5dc] border border-[#138808] rounded-xl p-3 mb-4 text-sm text-[#0a5c05] font-medium flex items-center gap-2 fade-in-up">
            ✓ Profile updated successfully
          </div>
        )}

        {/* Profile header */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1B3A6B] to-[#2a5298] flex items-center justify-center text-white text-2xl font-bold shadow flex-shrink-0">
              {profile.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="font-serif text-xl font-bold text-[#1B3A6B]">{profile.name}</h1>
              <p className="text-sm text-[#4a5568]">{profile.age} years · {profile.gender} · {profile.location}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="bg-[#e8eef8] text-[#2a5298] text-xs px-2.5 py-1 rounded-full font-medium">
                  {profile.language} speaker
                </span>
                <span className="bg-[#FFF3DC] text-[#7c4a03] text-xs px-2.5 py-1 rounded-full font-medium">
                  {profile.employment_pref}
                </span>
                <span className="bg-[#dcf5dc] text-[#0a5c05] text-xs px-2.5 py-1 rounded-full font-medium">
                  {profile.travel_range}
                </span>
              </div>
            </div>
            <button
              onClick={() => navigate('voice')}
              className="text-xs text-[#2a5298] hover:underline flex items-center gap-1 flex-shrink-0"
            >
              🎙️ Redo assessment
            </button>
          </div>
        </div>

        {/* Profile sections grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          {/* Personal Details */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
            <h2 className="font-serif text-base font-bold text-[#1B3A6B] mb-4 pb-2 border-b border-[#f0f4fb]">
              📋 Personal Details
            </h2>
            <div className="space-y-4">
              <EditableField field="name" label="Full Name" value={profile.name} />
              <EditableField field="age" label="Age" value={profile.age} />
              <SelectField
                field="gender"
                label="Gender"
                value={profile.gender}
                options={['Female', 'Male', 'Other', 'Prefer not to say']}
              />
              <EditableField field="phone" label="Mobile Number" value={profile.phone} />
            </div>
          </div>

          {/* Location & Language */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
            <h2 className="font-serif text-base font-bold text-[#1B3A6B] mb-4 pb-2 border-b border-[#f0f4fb]">
              📍 Location & Language
            </h2>
            <div className="space-y-4">
              <EditableField field="location" label="Current Location" value={profile.location} />
              <EditableField field="preferred_location" label="Preferred Work Location" value={profile.preferred_location} />
              <SelectField
                field="language"
                label="Preferred Language"
                value={profile.language}
                options={['Hindi', 'English', 'Bengali', 'Telugu', 'Marathi', 'Tamil', 'Other']}
              />
              <SelectField
                field="travel_range"
                label="Travel Range"
                value={profile.travel_range}
                options={['Within my village/ward', 'Within 5 km', 'Within 10 km', 'Within the district', 'Anywhere in the state', 'Open to relocation']}
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          {/* Background */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
            <h2 className="font-serif text-base font-bold text-[#1B3A6B] mb-4 pb-2 border-b border-[#f0f4fb]">
              🎓 Background & Work
            </h2>
            <div className="space-y-4">
              <SelectField
                field="education"
                label="Education"
                value={profile.education}
                options={['No formal education', 'Primary (Class 5)', 'Secondary (Class 10)', 'Higher Secondary (Class 12)', 'Diploma / ITI', 'Graduate or above']}
              />
              <SelectField
                field="traditional_occupation"
                label="Traditional Occupation"
                value={profile.traditional_occupation}
                options={['Farming / Agriculture', 'Weaving / Textile craft', 'Carpentry / Construction', 'Pottery / Artisan', 'Trading', 'Fishing / Animal husbandry', 'Healthcare', 'None', 'Other']}
              />
              <SelectField
                field="current_work"
                label="Current Work Status"
                value={profile.current_work}
                options={['Employed (salaried)', 'Self-employed', 'Daily wage worker', 'Seasonal worker', 'Homemaker seeking income', 'Looking for work', 'Student']}
              />
              <EditableField field="experience_years" label="Years of Experience" value={profile.experience_years} />
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0]">
            <h2 className="font-serif text-base font-bold text-[#1B3A6B] mb-4 pb-2 border-b border-[#f0f4fb]">
              🎯 Preferences
            </h2>
            <div className="space-y-4">
              <SelectField
                field="employment_pref"
                label="Employment Preference"
                value={profile.employment_pref}
                options={['Wage employment (salary)', 'Self-employment / Enterprise', 'Apprenticeship', 'Either / Open to both']}
              />
              <EditableField field="restrictions" label="Work Restrictions or Limitations" value={profile.restrictions} />
            </div>
          </div>
        </div>

        {/* Experience description */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-4">
          <h2 className="font-serif text-base font-bold text-[#1B3A6B] mb-2">
            💬 What you told us about your experience
          </h2>
          {editing === 'experience_desc' ? (
            <div className="space-y-2">
              <textarea
                defaultValue={profile.experience_desc}
                rows={3}
                onBlur={() => {}}
                className="w-full border border-[#1B3A6B] rounded-xl px-4 py-3 text-sm text-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-[#FF9933] resize-none"
                id="exp-desc-input"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const val = (document.getElementById('exp-desc-input') as HTMLTextAreaElement)?.value || profile.experience_desc;
                    handleSaveField('experience_desc', val);
                  }}
                  className="px-4 py-1.5 bg-[#138808] text-white rounded-lg text-sm font-semibold"
                >
                  Save
                </button>
                <button onClick={() => setEditing(null)} className="px-4 py-1.5 bg-[#f0f4fb] text-[#4a5568] rounded-lg text-sm">Cancel</button>
              </div>
            </div>
          ) : (
            <div className="group flex items-start justify-between gap-2">
              <div className="bg-[#f9fafb] border border-[#e2e8f0] rounded-xl p-4 text-sm text-[#4a5568] leading-relaxed italic flex-1">
                "{profile.experience_desc}"
              </div>
              <button onClick={() => setEditing('experience_desc')} className="opacity-0 group-hover:opacity-100 text-xs text-[#2a5298] hover:underline mt-2 transition-opacity flex-shrink-0">Edit</button>
            </div>
          )}
        </div>

        {/* Skills */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-4">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-serif text-base font-bold text-[#1B3A6B]">{t('skills_ai', lang)}</h2>
            <button onClick={() => setAddingSkill(!addingSkill)} className="text-xs text-[#2a5298] hover:underline">
              {addingSkill ? t('cancel', lang) : t('add_skill', lang)}
            </button>
          </div>
          <p className="text-xs text-[#9ca3af] mb-4">
            {t('skills_helper', lang)}
          </p>
          {addingSkill && (
            <div className="flex gap-2 mb-3">
              <input
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                placeholder="Enter skill name"
                className="flex-1 border border-[#1B3A6B] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                onKeyDown={e => e.key === 'Enter' && addSkill()}
              />
              <button onClick={addSkill} className="px-3 py-2 bg-[#138808] text-white rounded-lg text-sm font-semibold">Add</button>
            </div>
          )}
          <div className="space-y-2">
            {profile.skills.map((skill) => (
              <div key={skill} className="flex items-center justify-between gap-2 border border-[#e2e8f0] rounded-xl px-3 py-2.5 bg-[#fafbfc] hover:bg-[#f5f8ff] transition-colors">
                {editingSkill === skill ? (
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      value={editSkillValue}
                      onChange={e => setEditSkillValue(e.target.value)}
                      className="flex-1 border border-[#1B3A6B] rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
                      autoFocus
                    />
                    <button
                      onClick={() => {
                        if (editSkillValue.trim()) {
                          setProfile(p => ({ ...p, skills: p.skills.map(s => s === skill ? editSkillValue.trim() : s) }));
                        }
                        setEditingSkill(null);
                      }}
                      className="text-xs px-2 py-1 bg-[#138808] text-white rounded-lg font-semibold"
                    >
                      Save
                    </button>
                    <button onClick={() => setEditingSkill(null)} className="text-xs px-2 py-1 bg-[#f0f4fb] text-[#4a5568] rounded-lg">Cancel</button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] flex-shrink-0 ${confirmedSkills.has(skill) ? 'bg-[#138808] text-white' : 'bg-[#e2e8f0] text-[#9ca3af]'}`}>
                        ✓
                      </span>
                      <span className="text-sm text-[#1B3A6B] font-medium truncate">{skill}</span>
                      {confirmedSkills.has(skill) && (
                        <span className="text-[9px] text-[#138808] font-semibold flex-shrink-0">Confirmed</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        onClick={() => setConfirmedSkills(prev => { const n = new Set(prev); n.has(skill) ? n.delete(skill) : n.add(skill); return n; })}
                        className={`text-[10px] px-2 py-1 rounded-lg font-semibold transition-colors ${confirmedSkills.has(skill) ? 'bg-[#dcf5dc] text-[#138808]' : 'bg-[#f0f4fb] text-[#6b7280] hover:bg-[#dcf5dc] hover:text-[#138808]'}`}
                        title="Confirm skill"
                      >
                        {t('confirm_skill', lang)}
                      </button>
                      <button
                        onClick={() => { setEditingSkill(skill); setEditSkillValue(skill); }}
                        className="text-[10px] px-2 py-1 bg-[#f0f4fb] text-[#6b7280] hover:bg-[#e8eef8] hover:text-[#2a5298] rounded-lg transition-colors"
                        title="Edit skill name"
                      >
                        ✏ {t('edit', lang)}
                      </button>
                      <button
                        onClick={() => removeSkill(skill)}
                        className="text-[10px] px-2 py-1 bg-[#f0f4fb] text-[#9ca3af] hover:bg-red-50 hover:text-red-400 rounded-lg transition-colors"
                        title="Remove skill"
                      >
                        {t('remove', lang)}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
          {confirmedSkills.size > 0 && (
            <p className="text-xs text-[#138808] mt-3 font-medium">
              ✓ {confirmedSkills.size} of {profile.skills.length} skills confirmed
            </p>
          )}
        </div>

        {/* Skills to Learn */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-4">
          <h2 className="font-serif text-base font-bold text-[#1B3A6B] mb-4">📚 Skills I want to learn</h2>
          <div className="flex flex-wrap gap-2">
            {profile.skills_to_learn.map((skill) => (
              <span
                key={skill}
                className="bg-[#f0f4fb] text-[#2a5298] border border-[#c5d0e8] text-sm px-3 py-1.5 rounded-full font-medium flex items-center gap-1.5 group"
              >
                → {skill}
                <button
                  onClick={() => setProfile({ ...profile, skills_to_learn: profile.skills_to_learn.filter(s => s !== skill) })}
                  className="opacity-0 group-hover:opacity-100 text-[#9ca3af] hover:text-red-400 transition-opacity text-xs"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-4">
          <h2 className="font-serif text-base font-bold text-[#1B3A6B] mb-4">💡 Interests & Aspirations</h2>
          <div className="flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <span
                key={interest}
                className="bg-[#FFF3DC] text-[#7c4a03] text-sm px-3 py-1.5 rounded-full font-medium"
              >
                → {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Previous Career History */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] mb-6">
          <h2 className="font-serif text-base font-bold text-[#1B3A6B] mb-3">
            📜 Previous Career History
          </h2>
          <EditableField
            field="career_history"
            label="Work history (formal and informal)"
            value={profile.career_history}
            multiline
          />
          <p className="text-xs text-[#9ca3af] mt-2">
            Include seasonal work, family business contributions, community roles and informal employment.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate('skillgap')}
            className="flex-1 bg-[#1B3A6B] hover:bg-[#2a5298] text-white py-4 rounded-xl text-base font-semibold transition-all flex items-center justify-center gap-2"
          >
            {t('view_skillgap', lang)}
          </button>
          <button
            onClick={() => navigate('pathways')}
            className="flex-1 bg-[#FF9933] hover:bg-[#e8851a] text-white py-4 rounded-xl text-base font-semibold transition-all flex items-center justify-center gap-2"
          >
            {t('see_pathways', lang)}
          </button>
        </div>
      </div>
    </div>
  );
}
