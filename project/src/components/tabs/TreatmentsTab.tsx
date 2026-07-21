import { useState } from 'react';
import { Copy, Check, ClipboardCheck, ExternalLink, FlaskConical } from 'lucide-react';
import { SectionCard, BulletList } from './TabShared';

interface Exercise {
  name: string;
  sets?: string;
  reps?: string;
  notes?: string;
}

interface TreatmentsData {
  evidence_summary?: string;
  manual_therapy?: string[];
  therapeutic_exercise?: Exercise[];
  modalities?: string[];
  education?: string[];
  progressions?: string[];
  precautions?: string[];
}

function buildTreatmentsCopyText(pathologyName: string, d: TreatmentsData): string {
  const lines = [`PHYSICAL THERAPY TREATMENT PLAN — ${pathologyName}`, ''];

  if (d.evidence_summary) {
    lines.push('EVIDENCE SUMMARY:', d.evidence_summary, '');
  }
  if (d.manual_therapy?.length) {
    lines.push('MANUAL THERAPY:');
    d.manual_therapy.forEach(t => lines.push(`  • ${t}`));
    lines.push('');
  }
  if (d.therapeutic_exercise?.length) {
    lines.push('THERAPEUTIC EXERCISE:');
    d.therapeutic_exercise.forEach(ex => {
      const detail = [ex.sets ? `Sets: ${ex.sets}` : '', ex.reps ? `Reps: ${ex.reps}` : ''].filter(Boolean).join(' | ');
      lines.push(`  • ${ex.name}${detail ? ` (${detail})` : ''}${ex.notes ? ` — ${ex.notes}` : ''}`);
    });
    lines.push('');
  }
  if (d.modalities?.length) {
    lines.push('MODALITIES:');
    d.modalities.forEach(m => lines.push(`  • ${m}`));
    lines.push('');
  }
  if (d.education?.length) {
    lines.push('PATIENT EDUCATION:');
    d.education.forEach(e => lines.push(`  • ${e}`));
    lines.push('');
  }
  if (d.progressions?.length) {
    lines.push('PROGRESSIONS & PHASES:');
    d.progressions.forEach(p => lines.push(`  • ${p}`));
    lines.push('');
  }
  if (d.precautions?.length) {
    lines.push('PRECAUTIONS / CONTRAINDICATIONS:');
    d.precautions.forEach(p => lines.push(`  ! ${p}`));
  }
  return lines.join('\n');
}

export default function TreatmentsTab({ data, pathologyName }: { data: Record<string, unknown>; pathologyName: string }) {
  const d = data as TreatmentsData;
  const [copied, setCopied] = useState(false);

  async function copyAll() {
    const text = buildTreatmentsCopyText(pathologyName, d);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  const manualTherapyCopy = d.manual_therapy
    ? `MANUAL THERAPY — ${pathologyName}\n${d.manual_therapy.map(t => `  • ${t}`).join('\n')}` : undefined;

  const exerciseCopy = d.therapeutic_exercise
    ? `THERAPEUTIC EXERCISE — ${pathologyName}\n${d.therapeutic_exercise.map(ex => {
        const detail = [ex.sets ? `Sets: ${ex.sets}` : '', ex.reps ? `Reps: ${ex.reps}` : ''].filter(Boolean).join(' | ');
        return `  • ${ex.name}${detail ? ` (${detail})` : ''}${ex.notes ? ` — ${ex.notes}` : ''}`;
      }).join('\n')}` : undefined;

  const educationCopy = d.education
    ? `PATIENT EDUCATION — ${pathologyName}\n${d.education.map(e => `  • ${e}`).join('\n')}` : undefined;

  return (
    <div>
      {/* Copy all button */}
      <div className="flex justify-end mb-4">
        <button onClick={copyAll}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-xs font-medium hover:bg-primary-700 transition-colors">
          {copied ? <><Check className="w-3.5 h-3.5" />Copied to EMR!</> : <><ClipboardCheck className="w-3.5 h-3.5" />Copy All to EMR</>}
        </button>
      </div>

      {d.evidence_summary && (
        <div className="card p-4 mb-4 bg-green-50 border-green-100">
          <h4 className="text-xs font-semibold text-green-800 mb-1.5">Evidence Summary</h4>
          <p className="text-sm text-slate-700 leading-relaxed">{d.evidence_summary}</p>
        </div>
      )}

      {d.manual_therapy?.length ? (
        <SectionCard title="Manual Therapy Techniques" copyable={manualTherapyCopy}>
          <BulletList items={d.manual_therapy} />
        </SectionCard>
      ) : null}

      {d.therapeutic_exercise?.length ? (
        <SectionCard title="Therapeutic Exercises" copyable={exerciseCopy}>
          <div className="space-y-2">
            {d.therapeutic_exercise.map((ex, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-semibold text-slate-800 text-sm">{ex.name}</div>
                  <ExerciseCopyButton exercise={ex} />
                </div>
                {(ex.sets || ex.reps) && (
                  <div className="flex gap-3 text-xs text-slate-500 mt-1">
                    {ex.sets && <span>Sets: <strong className="text-slate-700">{ex.sets}</strong></span>}
                    {ex.reps && <span>Reps: <strong className="text-slate-700">{ex.reps}</strong></span>}
                  </div>
                )}
                {ex.notes && <p className="text-xs text-slate-600 mt-1">{ex.notes}</p>}
              </div>
            ))}
          </div>
        </SectionCard>
      ) : null}

      {d.modalities?.length ? (
        <SectionCard title="Modalities">
          <BulletList items={d.modalities} />
        </SectionCard>
      ) : null}

      {d.education?.length ? (
        <SectionCard title="Patient Education" copyable={educationCopy}>
          <BulletList items={d.education} />
        </SectionCard>
      ) : null}

      {d.progressions?.length ? (
        <SectionCard title="Progressions & Rehabilitation Phases">
          <BulletList items={d.progressions} />
        </SectionCard>
      ) : null}

      {d.precautions?.length && (
        <div className="card p-5 border-red-200 bg-red-50">
          <h4 className="font-semibold text-red-800 text-sm mb-3">Precautions & Contraindications</h4>
          <ul className="space-y-1.5">
            {d.precautions.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}

      <EvidenceSearch pathologyName={pathologyName} />
    </div>
  );
}

function ExerciseCopyButton({ exercise }: { exercise: Exercise }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const detail = [exercise.sets ? `Sets: ${exercise.sets}` : '', exercise.reps ? `Reps: ${exercise.reps}` : ''].filter(Boolean).join(' | ');
    const text = `${exercise.name}${detail ? ` (${detail})` : ''}${exercise.notes ? `\n  Note: ${exercise.notes}` : ''}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button onClick={copy} title="Copy to EMR"
      className="p-1 text-slate-300 hover:text-primary-500 transition-colors flex-shrink-0">
      {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

function formatMedicalQuery(name: string): string {
  return name.replace(/\(CVA\)/i, '').trim();
}

function EvidenceSearch({ pathologyName }: { pathologyName: string }) {
  const [oeCopied, setOeCopied] = useState(false);

  const query = formatMedicalQuery(pathologyName);
  // PubMed Clinical Queries: public, no login required.
  // ?term injects the condition; filters limit to systematic reviews + clinical trials.
  const pubmedUrl =
    `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(query + ' physical therapy rehabilitation')}` +
    `&filter=pubt.systematicreview&filter=pubt.clinicaltrial&sort=date`;

  async function openEvidence() {
    // Copy the query to clipboard so user can paste it immediately after the tab opens.
    await navigator.clipboard.writeText(`${query} physical therapy rehabilitation`);
    setOeCopied(true);
    setTimeout(() => setOeCopied(false), 3000);
    window.open('https://www.openevidence.com', '_blank', 'noopener,noreferrer');
  }

  function openPubMed() {
    window.open(pubmedUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="mt-6 rounded-xl border border-sky-200 bg-gradient-to-br from-sky-50 to-slate-50 overflow-hidden">
      <div className="px-5 py-4 border-b border-sky-100 flex items-center gap-2.5">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-sky-100">
          <FlaskConical className="w-4 h-4 text-sky-600" />
        </div>
        <div>
          <h4 className="font-semibold text-slate-800 text-sm">Live Evidence Search</h4>
          <p className="text-xs text-slate-500">Pull the latest trials and systematic reviews for this condition</p>
        </div>
      </div>

      <div className="px-5 py-4 space-y-3">
        {/* Query preview */}
        <div className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg">
          <span className="text-xs text-slate-400 font-medium flex-shrink-0">Query</span>
          <span className="text-xs text-slate-700 font-mono truncate">{query} physical therapy rehabilitation</span>
        </div>

        {/* Open Evidence — opens platform, auto-copies query */}
        <button
          onClick={openEvidence}
          className="w-full flex items-center gap-3 px-4 py-3 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white rounded-lg text-sm font-medium transition-all duration-150 shadow-sm hover:shadow-md group"
        >
          <FlaskConical className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
          <div className="flex-1 text-left">
            <div className="font-semibold leading-tight">Open Evidence</div>
            <div className="text-xs text-sky-200 font-normal">
              {oeCopied ? 'Query copied to clipboard — paste it in the search bar' : 'Opens platform · query copied to clipboard'}
            </div>
          </div>
          {oeCopied
            ? <Check className="w-4 h-4 text-sky-200 flex-shrink-0" />
            : <ExternalLink className="w-3.5 h-3.5 opacity-60 flex-shrink-0" />}
        </button>

        {/* PubMed Clinical Queries — injects query directly, no login needed */}
        <button
          onClick={openPubMed}
          className="w-full flex items-center gap-3 px-4 py-3 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 border border-slate-200 hover:border-slate-300 rounded-lg text-sm font-medium transition-all duration-150 shadow-sm group"
        >
          <svg className="w-4 h-4 text-slate-500 flex-shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
          <div className="flex-1 text-left">
            <div className="font-semibold leading-tight">PubMed Clinical Queries</div>
            <div className="text-xs text-slate-400 font-normal">Live results · clinical trials + systematic reviews · no login</div>
          </div>
          <ExternalLink className="w-3.5 h-3.5 opacity-40 flex-shrink-0" />
        </button>
      </div>
    </div>
  );
}
