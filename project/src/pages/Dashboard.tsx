import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, X, ChevronRight, ArrowLeft,
  Bone, Brain, Heart, Flame, Dna,
  Wheat, Droplets, GitMerge, Layers,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { BodyCategory, CategoryType, Pathology } from '../types';
import Layout, { Breadcrumb } from '../components/Layout';

// ── Per-system visual config ─────────────────────────────────────────────────
const SYSTEM_CONFIG: Record<CategoryType, {
  icon: React.ComponentType<{ className?: string }>;
  card: string;
  icon_bg: string;
  icon_fg: string;
  badge: string;
}> = {
  musculoskeletal:          { icon: Bone,     card: 'border-blue-100 hover:border-blue-300 hover:bg-blue-50/30',          icon_bg: 'bg-blue-100',    icon_fg: 'text-blue-600',    badge: 'bg-blue-100 text-blue-700' },
  neuromuscular:            { icon: Brain,    card: 'border-violet-100 hover:border-violet-300 hover:bg-violet-50/30',    icon_bg: 'bg-violet-100',  icon_fg: 'text-violet-600',  badge: 'bg-violet-100 text-violet-700' },
  cardiovascular_pulmonary: { icon: Heart,    card: 'border-rose-100 hover:border-rose-300 hover:bg-rose-50/30',          icon_bg: 'bg-rose-100',    icon_fg: 'text-rose-600',    badge: 'bg-rose-100 text-rose-700' },
  integumentary:            { icon: Flame,    card: 'border-orange-100 hover:border-orange-300 hover:bg-orange-50/30',    icon_bg: 'bg-orange-100',  icon_fg: 'text-orange-600',  badge: 'bg-orange-100 text-orange-700' },
  metabolic_endocrine:      { icon: Dna,      card: 'border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50/30', icon_bg: 'bg-emerald-100', icon_fg: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-700' },
  gastrointestinal:         { icon: Wheat,    card: 'border-amber-100 hover:border-amber-300 hover:bg-amber-50/30',       icon_bg: 'bg-amber-100',   icon_fg: 'text-amber-600',   badge: 'bg-amber-100 text-amber-700' },
  genitourinary:            { icon: Droplets, card: 'border-cyan-100 hover:border-cyan-300 hover:bg-cyan-50/30',          icon_bg: 'bg-cyan-100',    icon_fg: 'text-cyan-600',    badge: 'bg-cyan-100 text-cyan-700' },
  lymphatic:                { icon: GitMerge, card: 'border-teal-100 hover:border-teal-300 hover:bg-teal-50/30',          icon_bg: 'bg-teal-100',    icon_fg: 'text-teal-600',    badge: 'bg-teal-100 text-teal-700' },
  system_interactions:      { icon: Layers,   card: 'border-slate-200 hover:border-slate-400 hover:bg-slate-50/50',       icon_bg: 'bg-slate-100',   icon_fg: 'text-slate-600',   badge: 'bg-slate-100 text-slate-700' },
};

function systemLabel(type: CategoryType): string {
  return {
    musculoskeletal:          'Musculoskeletal',
    neuromuscular:            'Neuromuscular',
    cardiovascular_pulmonary: 'Cardiovascular / Pulmonary',
    integumentary:            'Integumentary',
    metabolic_endocrine:      'Metabolic / Endocrine',
    gastrointestinal:         'Gastrointestinal',
    genitourinary:            'Genitourinary',
    lymphatic:                'Lymphatic',
    system_interactions:      'System Interactions',
  }[type];
}

// ── Musculoskeletal body-region sub-navigation ────────────────────────────────
const MSK_REGIONS: { id: string; label: string; slugs: string[] }[] = [
  {
    id: 'spine',
    label: 'Spine & Back',
    slugs: [
      'cervical-radiculopathy', 'cervical-spondylosis', 'whiplash', 'hyperkyphosis',
      'rib-dysfunction', 'lumbar-disc-herniation', 'lumbar-stenosis',
      'low-back-pain', 'spondylolisthesis', 'si-joint-dysfunction',
    ],
  },
  {
    id: 'shoulder',
    label: 'Shoulder',
    slugs: [
      'rotator-cuff-tear', 'adhesive-capsulitis', 'subacromial-bursitis',
      'slap-lesion', 'biceps-tendinopathy',
    ],
  },
  {
    id: 'elbow',
    label: 'Elbow / Wrist / Hand',
    slugs: [
      'lateral-epicondylalgia', 'medial-epicondylalgia', 'ucl-sprain',
      'radial-tunnel', 'tfcc-tear', 'scaphoid-fracture',
      'de-quervain', 'trigger-finger', 'carpal-tunnel',
    ],
  },
  {
    id: 'hip',
    label: 'Hip',
    slugs: ['hip-osteoarthritis', 'fai', 'hip-labral-tear', 'gtps'],
  },
  {
    id: 'knee',
    label: 'Knee',
    slugs: [
      'knee-osteoarthritis', 'acl-tear', 'pfps', 'pcl-tear',
      'mcl-sprain', 'meniscus-tear', 'itbs', 'patellar-tendinopathy',
    ],
  },
  {
    id: 'foot',
    label: 'Foot & Ankle',
    slugs: [
      'lateral-ankle-sprain', 'achilles-tendinopathy', 'plantar-fasciitis',
      'chronic-ankle-instability', 'morton-neuroma', 'hallux-valgus',
    ],
  },
];

const REGION_COLORS: Record<string, { tile: string; badge: string; dot: string }> = {
  spine:    { tile: 'hover:bg-blue-50 border-blue-100 hover:border-blue-300',       badge: 'bg-blue-100 text-blue-700',     dot: 'bg-blue-400' },
  shoulder: { tile: 'hover:bg-indigo-50 border-indigo-100 hover:border-indigo-300', badge: 'bg-indigo-100 text-indigo-700', dot: 'bg-indigo-400' },
  elbow:    { tile: 'hover:bg-sky-50 border-sky-100 hover:border-sky-300',          badge: 'bg-sky-100 text-sky-700',       dot: 'bg-sky-400' },
  hip:      { tile: 'hover:bg-violet-50 border-violet-100 hover:border-violet-300', badge: 'bg-violet-100 text-violet-700', dot: 'bg-violet-400' },
  knee:     { tile: 'hover:bg-cyan-50 border-cyan-100 hover:border-cyan-300',       badge: 'bg-cyan-100 text-cyan-700',     dot: 'bg-cyan-400' },
  foot:     { tile: 'hover:bg-teal-50 border-teal-100 hover:border-teal-300',       badge: 'bg-teal-100 text-teal-700',     dot: 'bg-teal-400' },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<BodyCategory[]>([]);
  const [pathologies, setPathologies] = useState<Pathology[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [mskRegion, setMskRegion] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      supabase.from('body_categories').select('*').order('display_order'),
      supabase.from('pathologies').select('*').order('name'),
    ]).then(([{ data: cats }, { data: paths }]) => {
      if (cats) setCategories(cats);
      if (paths) setPathologies(paths);
      setLoading(false);
    });
  }, []);

  function toggleExpand(catId: string) {
    if (expanded === catId) {
      setExpanded(null);
      setMskRegion(null);
    } else {
      setExpanded(catId);
      setMskRegion(null);
    }
  }

  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    const q = search.toLowerCase();
    return pathologies.filter(p => p.name.toLowerCase().includes(q)).slice(0, 12);
  }, [pathologies, search]);

  const visibleCats = useMemo(() => {
    if (!search.trim()) return categories;
    const q = search.toLowerCase();
    return categories.filter(cat => {
      if (cat.name.toLowerCase().includes(q)) return true;
      return pathologies.some(p => p.body_category_id === cat.id && p.name.toLowerCase().includes(q));
    });
  }, [categories, pathologies, search]);

  const pathsFor = (catId: string) => pathologies.filter(p => p.body_category_id === catId);

  const pathsForRegion = (catId: string, region: typeof MSK_REGIONS[0]) =>
    pathologies.filter(p => p.body_category_id === catId && region.slugs.includes(p.slug));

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
        <Breadcrumb items={[{ label: 'Dashboard' }]} />

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Clinical Reference Directory</h1>
          <p className="text-slate-500 mt-1 text-sm">Browse conditions across all 9 physiological systems</p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" className="input pl-9 pr-9" placeholder="Search pathologies and conditions…"
            value={search} onChange={e => setSearch(e.target.value)} />
          {search && (
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              onClick={() => setSearch('')}><X className="w-4 h-4" /></button>
          )}
        </div>

        {/* Global search results */}
        {search && searchResults.length > 0 && (
          <div className="card mb-6 overflow-hidden animate-slide-up">
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {searchResults.map(p => {
                const cat = categories.find(c => c.id === p.body_category_id);
                const cfg = cat ? SYSTEM_CONFIG[cat.type] : null;
                return (
                  <button key={p.id} onClick={() => navigate(`/pathology/${p.id}`)}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 text-left transition-colors group">
                    <div>
                      <div className="text-sm font-medium text-slate-900 group-hover:text-primary-700 transition-colors">{p.name}</div>
                      {cat && (
                        <span className={`inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full ${cfg?.badge ?? 'bg-slate-100 text-slate-600'}`}>
                          {cat.name}
                        </span>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary-500" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 9-system grid */}
        {visibleCats.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No results for "{search}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleCats.map(cat => {
              const cfg = SYSTEM_CONFIG[cat.type] ?? SYSTEM_CONFIG.system_interactions;
              const Icon = cfg.icon;
              const paths = pathsFor(cat.id);
              const isExpanded = expanded === cat.id;
              const isMsk = cat.type === 'musculoskeletal';

              return (
                <div key={cat.id}
                  className={`card border transition-all duration-200 ${cfg.card} ${isExpanded ? 'ring-2 ring-offset-1 ring-slate-300' : ''}`}>

                  {/* Card header */}
                  <button className="w-full flex items-center gap-4 px-5 py-4 text-left"
                    onClick={() => toggleExpand(cat.id)}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.icon_bg}`}>
                      <Icon className={`w-5 h-5 ${cfg.icon_fg}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-900 text-sm">{cat.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{paths.length} condition{paths.length !== 1 ? 's' : ''}</div>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform flex-shrink-0 ${isExpanded ? 'rotate-90' : ''}`} />
                  </button>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="border-t border-slate-200 animate-slide-up">

                      {/* ── MSK: region picker ── */}
                      {isMsk && mskRegion === null && (
                        <div className="p-3">
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5 px-1">Select Body Region</p>
                          <div className="grid grid-cols-2 gap-2">
                            {MSK_REGIONS.map(region => {
                              const rPaths = pathsForRegion(cat.id, region);
                              const rc = REGION_COLORS[region.id];
                              return (
                                <button key={region.id}
                                  onClick={() => setMskRegion(region.id)}
                                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-left transition-all duration-150 group ${rc.tile}`}>
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${rc.dot}`} />
                                    <span className="text-xs font-medium text-slate-700 leading-tight">{region.label}</span>
                                  </div>
                                  <div className="flex items-center gap-1 flex-shrink-0 ml-1">
                                    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${rc.badge}`}>
                                      {rPaths.length}
                                    </span>
                                    <ChevronRight className="w-3 h-3 text-slate-300 group-hover:text-slate-500 transition-colors" />
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* ── MSK: region condition list ── */}
                      {isMsk && mskRegion !== null && (() => {
                        const region = MSK_REGIONS.find(r => r.id === mskRegion)!;
                        const rc = REGION_COLORS[mskRegion];
                        const rPaths = pathsForRegion(cat.id, region);
                        return (
                          <>
                            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 border-b border-slate-100">
                              <button
                                onClick={() => setMskRegion(null)}
                                className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 transition-colors font-medium">
                                <ArrowLeft className="w-3.5 h-3.5" />
                                Regions
                              </button>
                              <span className="text-slate-300 text-xs">/</span>
                              <div className="flex items-center gap-1.5">
                                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${rc.dot}`} />
                                <span className="text-xs font-semibold text-slate-700">{region.label}</span>
                              </div>
                              <span className={`ml-auto text-xs font-semibold px-1.5 py-0.5 rounded-full ${rc.badge}`}>
                                {rPaths.length}
                              </span>
                            </div>
                            {rPaths.length === 0
                              ? <p className="px-5 py-3 text-sm text-slate-400">No conditions in this region</p>
                              : <ul className="divide-y divide-slate-100">
                                {rPaths.map(path => (
                                  <li key={path.id}>
                                    <button onClick={() => navigate(`/pathology/${path.id}`)}
                                      className="w-full flex items-center justify-between px-5 py-3 hover:bg-white/80 text-left text-sm transition-colors group">
                                      <div>
                                        <span className="font-medium text-slate-800 group-hover:text-primary-700 transition-colors">{path.name}</span>
                                        {path.description && <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{path.description}</p>}
                                      </div>
                                      <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-primary-500 flex-shrink-0 ml-2" />
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            }
                          </>
                        );
                      })()}

                      {/* ── All other systems: flat condition list ── */}
                      {!isMsk && (
                        paths.length === 0
                          ? <p className="px-5 py-3 text-sm text-slate-400">No conditions yet</p>
                          : <ul className="divide-y divide-slate-100">
                            {paths.map(path => (
                              <li key={path.id}>
                                <button onClick={() => navigate(`/pathology/${path.id}`)}
                                  className="w-full flex items-center justify-between px-5 py-3 hover:bg-white/80 text-left text-sm transition-colors group">
                                  <div>
                                    <span className="font-medium text-slate-800 group-hover:text-primary-700 transition-colors">{path.name}</span>
                                    {path.description && <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{path.description}</p>}
                                  </div>
                                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-primary-500 flex-shrink-0 ml-2" />
                                </button>
                              </li>
                            ))}
                          </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
