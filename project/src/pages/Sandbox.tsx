import { useState, useEffect, useMemo, FormEvent } from 'react';
import { Plus, Dumbbell, ClipboardList, Trash2, Tag, Search, X, Filter, SlidersHorizontal, ChevronDown, ChevronUp, Copy, Check, Scan, ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { CustomExercise, PatientObservation, Pathology, RehabPhase, Difficulty } from '../types';
import Layout, { Breadcrumb } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';

type Section = 'exercises' | 'observations';

const MUSCLE_GROUPS = [
  'Rotator Cuff', 'Shoulder', 'Biceps', 'Triceps', 'Forearm', 'Wrist/Hand',
  'Pectorals', 'Latissimus Dorsi', 'Trapezius', 'Rhomboids', 'Erector Spinae',
  'Core/Abdomen', 'Glutes', 'Hip Flexors', 'Hip Abductors', 'Quadriceps',
  'Hamstrings', 'Calf', 'Tibialis Anterior', 'Peroneals',
];
const CATEGORIES = ['Strengthening', 'Stretching/Flexibility', 'Aerobic/Cardiovascular', 'Balance/Proprioception', 'Neuromuscular', 'Functional', 'Manual Therapy', 'Other'];
const REHAB_PHASES: RehabPhase[] = ['Acute', 'Subacute', 'Chronic', 'Return to Sport', 'Maintenance'];
const DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];
const EQUIPMENT_OPTIONS = ['None / Bodyweight', 'Resistance Band', 'Dumbbell', 'Barbell', 'Kettlebell', 'Machine', 'Cable', 'Foam Roller', 'Balance Board', 'Swiss Ball', 'TRX / Suspension', 'Treadmill', 'Stationary Bike', 'Pool / Aquatic', 'Other'];

const PHASE_COLORS: Record<RehabPhase, string> = {
  'Acute': 'bg-red-100 text-red-700',
  'Subacute': 'bg-orange-100 text-orange-700',
  'Chronic': 'bg-amber-100 text-amber-700',
  'Return to Sport': 'bg-green-100 text-green-700',
  'Maintenance': 'bg-blue-100 text-blue-700',
};

const DIFF_COLORS: Record<Difficulty, string> = {
  'Beginner': 'bg-slate-100 text-slate-600',
  'Intermediate': 'bg-primary-100 text-primary-700',
  'Advanced': 'bg-purple-100 text-purple-700',
};

export default function Sandbox() {
  useAuth();
  const [section, setSection] = useState<Section>('exercises');
  const [anatomyOpen, setAnatomyOpen] = useState(true);
  const [exercises, setExercises] = useState<CustomExercise[]>([]);
  const [observations, setObservations] = useState<PatientObservation[]>([]);
  const [pathologies, setPathologies] = useState<Pick<Pathology, 'id' | 'name'>[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & filters
  const [search, setSearch] = useState('');
  const [filterPhases, setFilterPhases] = useState<RehabPhase[]>([]);
  const [filterEquipment, setFilterEquipment] = useState<string[]>([]);
  const [filterCategories, setFilterCategories] = useState<string[]>([]);
  const [filterDifficulties, setFilterDifficulties] = useState<Difficulty[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterTag, setFilterTag] = useState('');

  // Exercise form
  const [showForm, setShowForm] = useState(false);
  const [exName, setExName] = useState('');
  const [exDesc, setExDesc] = useState('');
  const [exCat, setExCat] = useState('');
  const [exMuscles, setExMuscles] = useState<string[]>([]);
  const [exEquipment, setExEquipment] = useState('');
  const [exInstructions, setExInstructions] = useState('');
  const [exVideoUrl, setExVideoUrl] = useState('');
  const [exPathTags, setExPathTags] = useState<string[]>([]);
  const [exPhase, setExPhase] = useState<RehabPhase | ''>('');
  const [exSetsReps, setExSetsReps] = useState('');
  const [exDifficulty, setExDifficulty] = useState<Difficulty | ''>('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      supabase.from('custom_exercises').select('*').order('created_at', { ascending: false }),
      supabase.from('patient_observations').select('*').order('created_at', { ascending: false }),
      supabase.from('pathologies').select('id, name').order('name'),
    ]).then(([{ data: exs }, { data: obs }, { data: paths }]) => {
      setExercises(exs ?? []);
      setObservations(obs ?? []);
      setPathologies(paths ?? []);
      setLoading(false);
    });
  }, []);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!exName.trim()) return;
    setSaving(true);
    const { data } = await supabase.from('custom_exercises').insert({
      name: exName.trim(),
      description: exDesc.trim() || null,
      category: exCat || null,
      muscle_groups: exMuscles.length ? exMuscles : null,
      equipment: exEquipment || null,
      instructions: exInstructions.trim() || null,
      video_url: exVideoUrl.trim() || null,
      pathology_tags: exPathTags.length ? exPathTags : null,
      rehab_phase: exPhase || null,
      sets_reps: exSetsReps.trim() || null,
      difficulty: exDifficulty || null,
    }).select().single();
    if (data) setExercises(prev => [data, ...prev]);
    resetForm(); setSaving(false);
  }

  function resetForm() {
    setExName(''); setExDesc(''); setExCat(''); setExMuscles([]); setExEquipment('');
    setExInstructions(''); setExVideoUrl(''); setExPathTags([]);
    setExPhase(''); setExSetsReps(''); setExDifficulty('');
    setShowForm(false);
  }

  async function deleteExercise(id: string) {
    await supabase.from('custom_exercises').delete().eq('id', id);
    setExercises(prev => prev.filter(e => e.id !== id));
  }

  async function deleteObservation(id: string) {
    await supabase.from('patient_observations').delete().eq('id', id);
    setObservations(prev => prev.filter(o => o.id !== id));
  }

  function toggle<T>(val: T, set: React.Dispatch<React.SetStateAction<T[]>>) {
    set(prev => prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]);
  }

  const activeFilterCount = filterPhases.length + filterEquipment.length + filterCategories.length + filterDifficulties.length;

  const filteredExercises = useMemo(() => {
    return exercises.filter(ex => {
      const q = search.toLowerCase();
      if (search && !ex.name.toLowerCase().includes(q) &&
        !ex.category?.toLowerCase().includes(q) &&
        !ex.muscle_groups?.some(m => m.toLowerCase().includes(q)) &&
        !ex.equipment?.toLowerCase().includes(q)) return false;
      if (filterPhases.length && (!ex.rehab_phase || !filterPhases.includes(ex.rehab_phase))) return false;
      if (filterEquipment.length && (!ex.equipment || !filterEquipment.includes(ex.equipment))) return false;
      if (filterCategories.length && (!ex.category || !filterCategories.includes(ex.category))) return false;
      if (filterDifficulties.length && (!ex.difficulty || !filterDifficulties.includes(ex.difficulty))) return false;
      return true;
    });
  }, [exercises, search, filterPhases, filterEquipment, filterCategories, filterDifficulties]);

  const filteredObs = useMemo(() => {
    return observations.filter(obs => {
      const q = search.toLowerCase();
      if (search && !obs.observation_text.toLowerCase().includes(q) &&
        !obs.patient_label?.toLowerCase().includes(q) &&
        !obs.tags?.some(t => t.toLowerCase().includes(q))) return false;
      if (filterTag && !obs.tags?.includes(filterTag)) return false;
      return true;
    });
  }, [observations, search, filterTag]);

  const allObsTags = useMemo(() => [...new Set(observations.flatMap(o => o.tags ?? []))], [observations]);

  function clearFilters() {
    setFilterPhases([]); setFilterEquipment([]); setFilterCategories([]); setFilterDifficulties([]);
  }

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full" />
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: 'Clinician Sandbox' }]} />

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Clinician Sandbox</h1>
          <p className="text-slate-500 mt-1 text-sm">Build your personal clinical library — custom exercises, patient observations, and clinical data</p>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-slate-200 mb-6">
          {(['exercises', 'observations'] as Section[]).map(s => (
            <button key={s} onClick={() => setSection(s)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                section === s
                  ? s === 'exercises' ? 'border-primary-600 text-primary-700' : 'border-teal-600 text-teal-700'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}>
              {s === 'exercises' ? <Dumbbell className="w-4 h-4" /> : <ClipboardList className="w-4 h-4" />}
              {s === 'exercises' ? 'Custom Exercises' : 'Patient Observations'}
              <span className="ml-1 bg-slate-100 text-slate-600 text-xs px-1.5 py-0.5 rounded-full">
                {s === 'exercises' ? exercises.length : observations.length}
              </span>
            </button>
          ))}
        </div>

        {/* Search + action row */}
        <div className="flex gap-3 mb-5 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" className="input pl-9"
              placeholder={section === 'exercises' ? 'Search by name, category, muscle…' : 'Search observations, tags…'}
              value={search} onChange={e => setSearch(e.target.value)} />
            {search && <button className="absolute right-3 top-1/2 -translate-y-1/2" onClick={() => setSearch('')}>
              <X className="w-4 h-4 text-slate-400" /></button>}
          </div>

          {section === 'exercises' && (
            <>
              <button onClick={() => setSidebarOpen(!sidebarOpen)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  sidebarOpen || activeFilterCount > 0
                    ? 'bg-primary-50 border-primary-300 text-primary-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}>
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="bg-primary-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">{activeFilterCount}</span>
                )}
              </button>
              <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2 whitespace-nowrap">
                <Plus className="w-4 h-4" />New Exercise
              </button>
            </>
          )}
        </div>

        {section === 'exercises' && (
          <div className="flex gap-6">
            {/* Filter Sidebar */}
            {sidebarOpen && (
              <div className="w-60 flex-shrink-0 animate-slide-up">
                <div className="card p-4 sticky top-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-900 text-sm flex items-center gap-2">
                      <Filter className="w-4 h-4 text-primary-600" />Filters
                    </h3>
                    {activeFilterCount > 0 && (
                      <button onClick={clearFilters} className="text-xs text-slate-500 hover:text-primary-600 underline">Clear all</button>
                    )}
                  </div>

                  <FilterSection title="Rehab Phase">
                    {REHAB_PHASES.map(phase => (
                      <FilterChip key={phase} label={phase} active={filterPhases.includes(phase)}
                        color={PHASE_COLORS[phase]}
                        onClick={() => toggle(phase, setFilterPhases)} />
                    ))}
                  </FilterSection>

                  <FilterSection title="Difficulty">
                    {DIFFICULTIES.map(d => (
                      <FilterChip key={d} label={d} active={filterDifficulties.includes(d)}
                        color={DIFF_COLORS[d]}
                        onClick={() => toggle(d, setFilterDifficulties)} />
                    ))}
                  </FilterSection>

                  <FilterSection title="Category">
                    {CATEGORIES.map(cat => (
                      <FilterChip key={cat} label={cat} active={filterCategories.includes(cat)}
                        onClick={() => toggle(cat, setFilterCategories)} />
                    ))}
                  </FilterSection>

                  <FilterSection title="Equipment">
                    {EQUIPMENT_OPTIONS.map(eq => (
                      <FilterChip key={eq} label={eq} active={filterEquipment.includes(eq)}
                        onClick={() => toggle(eq, setFilterEquipment)} />
                    ))}
                  </FilterSection>
                </div>
              </div>
            )}

            {/* Exercise content */}
            <div className="flex-1 min-w-0">
              {/* Add Exercise Form */}
              {showForm && (
                <ExerciseForm
                  pathologies={pathologies}
                  exName={exName} setExName={setExName}
                  exDesc={exDesc} setExDesc={setExDesc}
                  exCat={exCat} setExCat={setExCat}
                  exMuscles={exMuscles} setExMuscles={setExMuscles}
                  exEquipment={exEquipment} setExEquipment={setExEquipment}
                  exInstructions={exInstructions} setExInstructions={setExInstructions}
                  exVideoUrl={exVideoUrl} setExVideoUrl={setExVideoUrl}
                  exPathTags={exPathTags} setExPathTags={setExPathTags}
                  exPhase={exPhase} setExPhase={setExPhase}
                  exSetsReps={exSetsReps} setExSetsReps={setExSetsReps}
                  exDifficulty={exDifficulty} setExDifficulty={setExDifficulty}
                  saving={saving}
                  onSubmit={handleSave}
                  onCancel={resetForm}
                />
              )}

              {filteredExercises.length === 0 ? (
                <div className="text-center py-16">
                  <Dumbbell className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                  <p className="text-slate-400 text-sm">
                    {exercises.length === 0 ? 'No custom exercises yet. Add your first one!' : 'No exercises match the current filters.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {filteredExercises.map(ex => (
                    <ExerciseCard key={ex.id} exercise={ex} pathologies={pathologies} onDelete={deleteExercise} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {section === 'observations' && (          <div>
            {allObsTags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-5 items-center">
                <span className="text-xs text-slate-500 flex items-center gap-1 mr-1"><Filter className="w-3 h-3" />Tag:</span>
                {allObsTags.map(tag => (
                  <button key={tag} onClick={() => setFilterTag(filterTag === tag ? '' : tag)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                      filterTag === tag ? 'bg-teal-600 text-white border-teal-600' : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                    }`}>{tag}</button>
                ))}
                {filterTag && <button onClick={() => setFilterTag('')} className="text-xs text-slate-500 hover:text-slate-700 underline">Clear</button>}
              </div>
            )}

            {filteredObs.length === 0 ? (
              <div className="text-center py-16">
                <ClipboardList className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                <p className="text-slate-400 text-sm">
                  {observations.length === 0 ? 'Log observations from any pathology page.' : 'No observations match your search.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredObs.map(obs => (
                  <ObservationCard key={obs.id} observation={obs} pathologies={pathologies} onDelete={deleteObservation} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── 3D Anatomy Tool ── */}
        <div className="mt-10">
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <button
              onClick={() => setAnatomyOpen(!anatomyOpen)}
              className="w-full flex items-center justify-between px-5 py-4 bg-gradient-to-r from-blue-50/60 to-slate-50 border-b border-slate-100 hover:from-blue-50 hover:to-slate-50 transition-colors text-left group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Scan className="w-[18px] h-[18px] text-blue-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900 text-sm">3D Anatomy Tool</h2>
                  <p className="text-xs text-slate-500">Interactive anatomical reference viewer — rotate, zoom, and explore structures</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                  {anatomyOpen ? 'Collapse' : 'Expand'}
                </span>
                {anatomyOpen
                  ? <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
                  : <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />}
              </div>
            </button>

            {anatomyOpen && (
              <div className="animate-slide-up">
                <iframe
                  src="https://proud-forest-0efbeae0f.7.azurestaticapps.net"
                  className="w-full h-[700px] border-0 block"
                  title="3D Anatomy Viewer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen"
                  loading="lazy"
                />
                <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-400">Click and drag to rotate · Scroll to zoom · Click a structure to identify it</span>
                  <a href="https://proud-forest-0efbeae0f.7.azurestaticapps.net" target="_blank" rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors flex-shrink-0 font-medium">
                    Open full screen <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="mb-4">
      <button onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
        {title}
        {open ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
      </button>
      {open && <div className="flex flex-wrap gap-1.5">{children}</div>}
    </div>
  );
}

function FilterChip({ label, active, onClick, color }: { label: string; active: boolean; onClick: () => void; color?: string }) {
  return (
    <button onClick={onClick}
      className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
        active
          ? color ? `${color} border-current font-medium` : 'bg-primary-600 text-white border-primary-600'
          : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:bg-primary-50'
      }`}>
      {label}
    </button>
  );
}

interface ExerciseFormProps {
  pathologies: Pick<Pathology, 'id' | 'name'>[];
  exName: string; setExName: (v: string) => void;
  exDesc: string; setExDesc: (v: string) => void;
  exCat: string; setExCat: (v: string) => void;
  exMuscles: string[]; setExMuscles: React.Dispatch<React.SetStateAction<string[]>>;
  exEquipment: string; setExEquipment: (v: string) => void;
  exInstructions: string; setExInstructions: (v: string) => void;
  exVideoUrl: string; setExVideoUrl: (v: string) => void;
  exPathTags: string[]; setExPathTags: React.Dispatch<React.SetStateAction<string[]>>;
  exPhase: RehabPhase | ''; setExPhase: (v: RehabPhase | '') => void;
  exSetsReps: string; setExSetsReps: (v: string) => void;
  exDifficulty: Difficulty | ''; setExDifficulty: (v: Difficulty | '') => void;
  saving: boolean;
  onSubmit: (e: FormEvent) => void;
  onCancel: () => void;
}

function ExerciseForm(props: ExerciseFormProps) {
  const { pathologies, exName, setExName, exDesc, setExDesc, exCat, setExCat,
    exMuscles, setExMuscles, exEquipment, setExEquipment, exInstructions, setExInstructions,
    exVideoUrl, setExVideoUrl, exPathTags, setExPathTags, exPhase, setExPhase,
    exSetsReps, setExSetsReps, exDifficulty, setExDifficulty, saving, onSubmit, onCancel } = props;

  return (
    <div className="card p-6 mb-6 animate-slide-up border-primary-200 bg-primary-50/20">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-slate-900">Add Custom Exercise</h3>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Exercise Name *</label>
            <input type="text" className="input" placeholder="e.g., Nordic Hamstring Curl"
              value={exName} onChange={e => setExName(e.target.value)} required />
          </div>
          <div>
            <label className="label">Category</label>
            <select className="input" value={exCat} onChange={e => setExCat(e.target.value)}>
              <option value="">Select category…</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="label">Rehab Phase</label>
            <select className="input" value={exPhase} onChange={e => setExPhase(e.target.value as RehabPhase | '')}>
              <option value="">Any phase…</option>
              {REHAB_PHASES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Difficulty</label>
            <select className="input" value={exDifficulty} onChange={e => setExDifficulty(e.target.value as Difficulty | '')}>
              <option value="">Select…</option>
              {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Sets / Reps</label>
            <input type="text" className="input" placeholder="e.g., 3×15"
              value={exSetsReps} onChange={e => setExSetsReps(e.target.value)} />
          </div>
        </div>

        <div>
          <label className="label">Description</label>
          <textarea className="textarea" rows={2} placeholder="Brief clinical description and application"
            value={exDesc} onChange={e => setExDesc(e.target.value)} />
        </div>

        <div>
          <label className="label">Muscle Groups</label>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {MUSCLE_GROUPS.map(m => (
              <button key={m} type="button" onClick={() => setExMuscles(prev => prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m])}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${exMuscles.includes(m) ? 'chip-active' : 'chip-inactive'}`}>
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Equipment</label>
            <select className="input" value={exEquipment} onChange={e => setExEquipment(e.target.value)}>
              <option value="">Select equipment…</option>
              {EQUIPMENT_OPTIONS.map(eq => <option key={eq} value={eq}>{eq}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Video URL (optional)</label>
            <input type="url" className="input" placeholder="https://…"
              value={exVideoUrl} onChange={e => setExVideoUrl(e.target.value)} />
          </div>
        </div>

        <div>
          <label className="label">Step-by-Step Instructions</label>
          <textarea className="textarea" rows={3} placeholder="1. Starting position… 2. Movement… 3. Return… Cues: …"
            value={exInstructions} onChange={e => setExInstructions(e.target.value)} />
        </div>

        <div>
          <label className="label">Tag to Pathologies</label>
          <div className="flex flex-wrap gap-1.5 mt-1 max-h-32 overflow-y-auto p-2 border border-slate-200 rounded-lg bg-white">
            {pathologies.map(p => (
              <button key={p.id} type="button"
                onClick={() => setExPathTags(prev => prev.includes(p.id) ? prev.filter(t => t !== p.id) : [...prev, p.id])}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${exPathTags.includes(p.id) ? 'chip-teal-active' : 'chip-teal-inactive'}`}>
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving || !exName.trim()} className="btn-primary">
            {saving ? 'Saving…' : 'Save Exercise'}
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </div>
  );
}

function ExerciseCard({ exercise, pathologies, onDelete }: {
  exercise: CustomExercise;
  pathologies: Pick<Pathology, 'id' | 'name'>[];
  onDelete: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const taggedPaths = pathologies.filter(p => exercise.pathology_tags?.includes(p.id));

  async function copyExercise() {
    const lines = [`${exercise.name}`];
    if (exercise.category) lines.push(`Category: ${exercise.category}`);
    if (exercise.rehab_phase) lines.push(`Phase: ${exercise.rehab_phase}`);
    if (exercise.difficulty) lines.push(`Difficulty: ${exercise.difficulty}`);
    if (exercise.sets_reps) lines.push(`Sets/Reps: ${exercise.sets_reps}`);
    if (exercise.equipment) lines.push(`Equipment: ${exercise.equipment}`);
    if (exercise.instructions) lines.push(`\nInstructions:\n${exercise.instructions}`);
    await navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-semibold text-slate-900 text-sm">{exercise.name}</h4>
            {exercise.rehab_phase && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PHASE_COLORS[exercise.rehab_phase]}`}>
                {exercise.rehab_phase}
              </span>
            )}
            {exercise.difficulty && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${DIFF_COLORS[exercise.difficulty]}`}>
                {exercise.difficulty}
              </span>
            )}
          </div>
          {exercise.category && <div className="text-xs text-slate-500 mt-0.5">{exercise.category}{exercise.sets_reps ? ` · ${exercise.sets_reps}` : ''}</div>}
          {exercise.description && <p className="text-xs text-slate-500 mt-1 line-clamp-2">{exercise.description}</p>}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button onClick={copyExercise} title="Copy to clipboard"
            className="p-1.5 text-slate-300 hover:text-primary-500 transition-colors">
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </button>
          <button onClick={() => setExpanded(!expanded)}
            className="text-xs text-primary-600 hover:text-primary-700 px-2 py-1 rounded hover:bg-primary-50 transition-colors">
            {expanded ? 'Less' : 'More'}
          </button>
          <button onClick={() => onDelete(exercise.id)} className="p-1.5 text-slate-300 hover:text-red-400 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {exercise.muscle_groups && exercise.muscle_groups.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {exercise.muscle_groups.map(m => (
            <span key={m} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{m}</span>
          ))}
        </div>
      )}

      {expanded && (
        <div className="mt-3 pt-3 border-t border-slate-100 space-y-2 animate-slide-up">
          {exercise.equipment && (
            <div><span className="text-xs font-medium text-slate-700">Equipment: </span><span className="text-xs text-slate-600">{exercise.equipment}</span></div>
          )}
          {exercise.instructions && (
            <div>
              <div className="text-xs font-medium text-slate-700 mb-1">Instructions</div>
              <p className="text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">{exercise.instructions}</p>
            </div>
          )}
          {exercise.video_url && (
            <div><span className="text-xs font-medium text-slate-700">Video: </span>
              <a href={exercise.video_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary-600 hover:underline">View Demo</a>
            </div>
          )}
          {taggedPaths.length > 0 && (
            <div>
              <div className="text-xs font-medium text-slate-700 mb-1">Related Conditions</div>
              <div className="flex flex-wrap gap-1">
                {taggedPaths.map(p => (
                  <span key={p.id} className="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-100">{p.name}</span>
                ))}
              </div>
            </div>
          )}
          <div className="text-xs text-slate-400">Added {new Date(exercise.created_at).toLocaleDateString()}</div>
        </div>
      )}
    </div>
  );
}

function ObservationCard({ observation, pathologies, onDelete }: {
  observation: PatientObservation;
  pathologies: Pick<Pathology, 'id' | 'name'>[];
  onDelete: (id: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const relatedPath = pathologies.find(p => p.id === observation.pathology_id);

  async function copyObs() {
    const lines = [];
    if (observation.patient_label) lines.push(`Patient: ${observation.patient_label}`);
    if (relatedPath) lines.push(`Condition: ${relatedPath.name}`);
    lines.push(`\n${observation.observation_text}`);
    if (observation.tags?.length) lines.push(`\nTags: ${observation.tags.join(', ')}`);
    lines.push(`Date: ${new Date(observation.created_at).toLocaleDateString()}`);
    await navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {observation.patient_label && <span className="font-semibold text-slate-900 text-sm">{observation.patient_label}</span>}
            {relatedPath && <span className="badge bg-primary-100 text-primary-700 text-xs px-2 py-0.5 rounded-full">{relatedPath.name}</span>}
            <span className="text-xs text-slate-400">{new Date(observation.created_at).toLocaleDateString()}</span>
          </div>
          <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{observation.observation_text}</p>
          {observation.tags && observation.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {observation.tags.map(tag => (
                <span key={tag} className="inline-flex items-center gap-1 text-xs bg-teal-50 text-teal-700 border border-teal-100 px-2 py-0.5 rounded-full">
                  <Tag className="w-2.5 h-2.5" />{tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-start gap-1 flex-shrink-0">
          <button onClick={copyObs} title="Copy observation" className="p-1.5 text-slate-300 hover:text-primary-500 transition-colors">
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </button>
          <button onClick={() => onDelete(observation.id)} className="p-1.5 text-slate-300 hover:text-red-400 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
