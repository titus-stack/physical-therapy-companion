import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, ClipboardList, Target, Dumbbell, Plus, Save, Trash2, Edit3, Tag } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Pathology, BodyCategory, PathologyContent, ClinicalNote, PatientObservation, TabKey, CategoryType } from '../types';
import Layout, { Breadcrumb } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { getDefaultContent } from '../data/defaultContent';

const SYSTEM_BADGE: Record<CategoryType, string> = {
  musculoskeletal:          'bg-blue-100 text-blue-700',
  neuromuscular:            'bg-violet-100 text-violet-700',
  cardiovascular_pulmonary: 'bg-rose-100 text-rose-700',
  integumentary:            'bg-orange-100 text-orange-700',
  metabolic_endocrine:      'bg-emerald-100 text-emerald-700',
  gastrointestinal:         'bg-amber-100 text-amber-700',
  genitourinary:            'bg-cyan-100 text-cyan-700',
  lymphatic:                'bg-teal-100 text-teal-700',
  system_interactions:      'bg-slate-100 text-slate-700',
};

const SYSTEM_LABEL: Record<CategoryType, string> = {
  musculoskeletal:          'Musculoskeletal',
  neuromuscular:            'Neuromuscular',
  cardiovascular_pulmonary: 'Cardiovascular / Pulmonary',
  integumentary:            'Integumentary',
  metabolic_endocrine:      'Metabolic / Endocrine',
  gastrointestinal:         'Gastrointestinal',
  genitourinary:            'Genitourinary',
  lymphatic:                'Lymphatic',
  system_interactions:      'System Interactions',
};

// Lazy-load each tab panel — heavy clinical content loads only when the tab is opened
const AnatomyTab = lazy(() => import('../components/tabs/AnatomyTab'));
const ExaminationTab = lazy(() => import('../components/tabs/ExaminationTab'));
const GoalsTab = lazy(() => import('../components/tabs/GoalsTab'));
const TreatmentsTab = lazy(() => import('../components/tabs/TreatmentsTab'));

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'anatomy', label: 'Anatomy & Pathophysiology', icon: BookOpen },
  { key: 'examination', label: 'PT Examination', icon: ClipboardList },
  { key: 'goals', label: 'SMART Goals', icon: Target },
  { key: 'treatments', label: 'Evidence-Based Treatments', icon: Dumbbell },
];

function TabSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="animate-spin w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full" />
    </div>
  );
}

export default function PathologyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [pathology, setPathology] = useState<Pathology | null>(null);
  const [category, setCategory] = useState<BodyCategory | null>(null);
  const [content, setContent] = useState<Record<TabKey, PathologyContent | null>>({
    anatomy: null, examination: null, goals: null, treatments: null,
  });
  const [notes, setNotes] = useState<ClinicalNote[]>([]);
  const [observations, setObservations] = useState<PatientObservation[]>([]);
  const [activeTab, setActiveTab] = useState<TabKey>('anatomy');
  const [loading, setLoading] = useState(true);

  const [showNoteForm, setShowNoteForm] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const [showObsForm, setShowObsForm] = useState(false);
  const [obsText, setObsText] = useState('');
  const [obsLabel, setObsLabel] = useState('');
  const [obsTags, setObsTags] = useState('');
  const [savingObs, setSavingObs] = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    const [{ data: path }, { data: contentRows }, { data: noteRows }, { data: obsRows }] = await Promise.all([
      supabase.from('pathologies').select('*, body_categories!body_category_id(*)').eq('id', id).maybeSingle(),
      supabase.from('pathology_content').select('*').eq('pathology_id', id),
      supabase.from('clinical_notes').select('*').eq('pathology_id', id).order('created_at', { ascending: false }),
      supabase.from('patient_observations').select('*').eq('pathology_id', id).order('created_at', { ascending: false }),
    ]);

    if (!path) { navigate('/dashboard'); return; }

    const p = path as Pathology & { body_categories: BodyCategory };
    setPathology(p);
    setCategory(p.body_categories);

    const map: Record<TabKey, PathologyContent | null> = { anatomy: null, examination: null, goals: null, treatments: null };
    (contentRows ?? []).forEach((row: PathologyContent) => { map[row.tab] = row; });
    setContent(map);
    setNotes(noteRows ?? []);
    setObservations(obsRows ?? []);
    setLoading(false);
  }, [id, navigate]);

  useEffect(() => { load(); }, [load]);

  async function saveNote() {
    if (!newNote.trim() || !id || !user) return;
    setSavingNote(true);
    await supabase.from('clinical_notes').insert({ pathology_id: id, note_text: newNote.trim() });
    setNewNote(''); setShowNoteForm(false); setSavingNote(false);
    await load();
  }

  async function deleteNote(noteId: string) {
    await supabase.from('clinical_notes').delete().eq('id', noteId);
    setNotes(prev => prev.filter(n => n.id !== noteId));
  }

  async function saveObservation() {
    if (!obsText.trim() || !id || !user) return;
    setSavingObs(true);
    const tags = obsTags.split(',').map(t => t.trim()).filter(Boolean);
    await supabase.from('patient_observations').insert({
      pathology_id: id,
      patient_label: obsLabel.trim() || null,
      observation_text: obsText.trim(),
      tags: tags.length ? tags : null,
    });
    setObsText(''); setObsLabel(''); setObsTags(''); setShowObsForm(false); setSavingObs(false);
    await load();
  }

  async function deleteObservation(obsId: string) {
    await supabase.from('patient_observations').delete().eq('id', obsId);
    setObservations(prev => prev.filter(o => o.id !== obsId));
  }

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full" />
      </div>
    </Layout>
  );

  if (!pathology || !category) return null;

  const tabData = content[activeTab]?.content ?? getDefaultContent(pathology.name, activeTab);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: category.name, to: '/dashboard' },
          { label: pathology.name },
        ]} />

        <div className="mb-6">
          <div className="flex items-start gap-3 flex-wrap mb-2">
            <span className={`badge text-xs font-medium px-2.5 py-1 rounded-full ${SYSTEM_BADGE[category.type] ?? 'bg-slate-100 text-slate-700'}`}>
              {category.name}
            </span>
            <span className="badge bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-full">
              {SYSTEM_LABEL[category.type] ?? category.type}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{pathology.name}</h1>
          {pathology.description && <p className="text-slate-500 mt-1 text-sm">{pathology.description}</p>}
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 mb-6 overflow-x-auto">
          <div className="flex min-w-max">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
                  activeTab === key ? 'border-primary-600 text-primary-700' : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}>
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Lazy-loaded tab content */}
        <div className="animate-fade-in">
          <Suspense fallback={<TabSpinner />}>
            {activeTab === 'anatomy' && <AnatomyTab data={tabData} />}
            {activeTab === 'examination' && <ExaminationTab data={tabData} />}
            {activeTab === 'goals' && <GoalsTab data={tabData} pathologyName={pathology.name} />}
            {activeTab === 'treatments' && <TreatmentsTab data={tabData} pathologyName={pathology.name} />}
          </Suspense>
        </div>

        {/* Clinical Pearls */}
        <div className="mt-8 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900 text-sm flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-amber-500" />
              My Clinical Pearls
            </h3>
            <button onClick={() => setShowNoteForm(!showNoteForm)} className="btn-secondary text-xs flex items-center gap-1.5 py-1.5">
              <Plus className="w-3.5 h-3.5" />Add Pearl
            </button>
          </div>

          {showNoteForm && (
            <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg animate-slide-up">
              <textarea className="textarea mb-3 bg-white" rows={3}
                placeholder="Add a clinical pearl or personal note…"
                value={newNote} onChange={e => setNewNote(e.target.value)} />
              <div className="flex gap-2">
                <button onClick={saveNote} disabled={savingNote || !newNote.trim()} className="btn-primary text-xs py-1.5">
                  <Save className="w-3.5 h-3.5 mr-1 inline" />{savingNote ? 'Saving…' : 'Save Pearl'}
                </button>
                <button onClick={() => { setShowNoteForm(false); setNewNote(''); }} className="btn-secondary text-xs py-1.5">Cancel</button>
              </div>
            </div>
          )}

          {notes.length === 0 && !showNoteForm
            ? <p className="text-sm text-slate-400 italic">No clinical pearls yet. Add your first one!</p>
            : <div className="space-y-2">
              {notes.map(note => (
                <div key={note.id} className="flex gap-3 p-3 bg-amber-50 border border-amber-100 rounded-lg">
                  <div className="flex-1 text-sm text-slate-800 whitespace-pre-wrap">{note.note_text}</div>
                  <div className="flex items-start gap-1.5 flex-shrink-0">
                    <span className="text-xs text-slate-400">{new Date(note.created_at).toLocaleDateString()}</span>
                    <button onClick={() => deleteNote(note.id)} className="text-slate-300 hover:text-red-400 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          }
        </div>

        {/* Patient Observations */}
        <div className="mt-4 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900 text-sm flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-teal-500" />
              Patient Observations
            </h3>
            <button onClick={() => setShowObsForm(!showObsForm)} className="btn-secondary text-xs flex items-center gap-1.5 py-1.5">
              <Plus className="w-3.5 h-3.5" />Log Observation
            </button>
          </div>

          {showObsForm && (
            <div className="mb-4 p-4 bg-teal-50 border border-teal-200 rounded-lg animate-slide-up space-y-3">
              <div>
                <label className="label text-xs">Patient Label (optional)</label>
                <input type="text" className="input" placeholder="e.g., PT-001, Case A"
                  value={obsLabel} onChange={e => setObsLabel(e.target.value)} />
              </div>
              <div>
                <label className="label text-xs">Observation</label>
                <textarea className="textarea" rows={3} placeholder="Describe your clinical observation…"
                  value={obsText} onChange={e => setObsText(e.target.value)} />
              </div>
              <div>
                <label className="label text-xs">Tags (comma-separated)</label>
                <input type="text" className="input" placeholder="e.g., acute, post-op, elderly"
                  value={obsTags} onChange={e => setObsTags(e.target.value)} />
              </div>
              <div className="flex gap-2">
                <button onClick={saveObservation} disabled={savingObs || !obsText.trim()} className="btn-teal text-xs py-1.5">
                  <Save className="w-3.5 h-3.5 mr-1 inline" />{savingObs ? 'Saving…' : 'Log Observation'}
                </button>
                <button onClick={() => { setShowObsForm(false); setObsText(''); setObsLabel(''); setObsTags(''); }} className="btn-secondary text-xs py-1.5">Cancel</button>
              </div>
            </div>
          )}

          {observations.length === 0 && !showObsForm
            ? <p className="text-sm text-slate-400 italic">No observations logged yet.</p>
            : <div className="space-y-2">
              {observations.map(obs => (
                <div key={obs.id} className="p-3 bg-teal-50 border border-teal-100 rounded-lg">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      {obs.patient_label && <div className="text-xs font-semibold text-teal-700 mb-1">{obs.patient_label}</div>}
                      <p className="text-sm text-slate-800 whitespace-pre-wrap">{obs.observation_text}</p>
                      {obs.tags && obs.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {obs.tags.map(tag => (
                            <span key={tag} className="inline-flex items-center gap-1 text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full border border-teal-200">
                              <Tag className="w-2.5 h-2.5" />{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-start gap-1.5 flex-shrink-0">
                      <span className="text-xs text-slate-400">{new Date(obs.created_at).toLocaleDateString()}</span>
                      <button onClick={() => deleteObservation(obs.id)} className="text-slate-300 hover:text-red-400 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          }
        </div>
      </div>
    </Layout>
  );
}
