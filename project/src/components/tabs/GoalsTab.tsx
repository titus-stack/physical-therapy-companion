import { useState } from 'react';
import { Edit3, Plus, X, Copy, Check, ClipboardCheck } from 'lucide-react';
import { SectionCard } from './TabShared';

interface GoalsData {
  short_term?: string[];
  long_term?: string[];
  functional?: string[];
}

function GoalTemplate({ text, onSave }: { text: string; onSave: (g: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(text);
  const [copied, setCopied] = useState(false);

  async function copyGoal() {
    await navigator.clipboard.writeText(val);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="p-3 rounded-lg border border-slate-200 bg-white">
      {editing ? (
        <div>
          <textarea className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none mb-2" rows={2}
            value={val} onChange={e => setVal(e.target.value)} />
          <div className="flex gap-2">
            <button onClick={() => { onSave(val); setEditing(false); }}
              className="bg-primary-600 text-white text-xs px-3 py-1 rounded-lg hover:bg-primary-700 transition-colors">
              Save Goal
            </button>
            <button onClick={() => setEditing(false)} className="btn-secondary text-xs py-1">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs text-slate-700 leading-relaxed flex-1">{val}</p>
          <div className="flex items-center gap-1 flex-shrink-0">
            <button onClick={copyGoal} title="Copy to EMR"
              className="p-1 text-slate-300 hover:text-primary-500 transition-colors">
              {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button onClick={() => setEditing(true)} title="Customize goal"
              className="p-1 text-slate-300 hover:text-primary-500 transition-colors">
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function buildGoalsCopyText(
  pathologyName: string,
  shortTerm: string[],
  longTerm: string[],
  functional: string[],
  customGoals: string[]
): string {
  const lines = [`PHYSICAL THERAPY GOALS — ${pathologyName}`, ''];
  if (shortTerm.length) {
    lines.push('SHORT-TERM GOALS (1–4 weeks):');
    shortTerm.forEach((g, i) => lines.push(`${i + 1}. ${g}`));
    lines.push('');
  }
  if (longTerm.length) {
    lines.push('LONG-TERM GOALS (4–12 weeks):');
    longTerm.forEach((g, i) => lines.push(`${i + 1}. ${g}`));
    lines.push('');
  }
  if (functional.length) {
    lines.push('FUNCTIONAL GOALS:');
    functional.forEach((g, i) => lines.push(`${i + 1}. ${g}`));
    lines.push('');
  }
  if (customGoals.length) {
    lines.push('ADDITIONAL GOALS:');
    customGoals.forEach((g, i) => lines.push(`${i + 1}. ${g}`));
    lines.push('');
  }
  lines.push('* Goals are SMART: Specific, Measurable, Achievable, Relevant, Time-bound.');
  lines.push('* Customize timeframes and measurements to each patient.');
  return lines.join('\n');
}

export default function GoalsTab({ data, pathologyName }: { data: Record<string, unknown>; pathologyName: string }) {
  const d = data as GoalsData;
  const [savedGoals, setSavedGoals] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [allCopied, setAllCopied] = useState(false);

  async function copyAllGoals() {
    const text = buildGoalsCopyText(
      pathologyName,
      d.short_term ?? [],
      d.long_term ?? [],
      d.functional ?? [],
      savedGoals
    );
    await navigator.clipboard.writeText(text);
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 2500);
  }

  return (
    <div>
      {/* Info banner */}
      <div className="card p-4 mb-4 bg-blue-50 border-blue-100 flex items-start justify-between gap-4">
        <p className="text-xs text-blue-700 leading-relaxed flex-1">
          <strong>SMART Framework:</strong> Goals must be Specific, Measurable, Achievable, Relevant, and Time-bound.
          Click <Edit3 className="w-3 h-3 inline mx-0.5" /> to customize any template for your patient.
          Click <Copy className="w-3 h-3 inline mx-0.5" /> on individual goals or use "Copy All to EMR" below.
        </p>
        <button onClick={copyAllGoals}
          className="flex items-center gap-1.5 px-3 py-2 bg-primary-600 text-white rounded-lg text-xs font-medium hover:bg-primary-700 transition-colors flex-shrink-0 whitespace-nowrap">
          {allCopied ? <><Check className="w-3.5 h-3.5" />Copied!</> : <><ClipboardCheck className="w-3.5 h-3.5" />Copy All to EMR</>}
        </button>
      </div>

      {d.short_term?.length ? (
        <SectionCard title="Short-Term Goals (1–4 weeks)">
          <div className="space-y-2">
            {d.short_term.map((g, i) => (
              <GoalTemplate key={i} text={g} onSave={edited => setSavedGoals(prev => [...prev, edited])} />
            ))}
          </div>
        </SectionCard>
      ) : null}

      {d.long_term?.length ? (
        <SectionCard title="Long-Term Goals (4–12 weeks)">
          <div className="space-y-2">
            {d.long_term.map((g, i) => (
              <GoalTemplate key={i} text={g} onSave={edited => setSavedGoals(prev => [...prev, edited])} />
            ))}
          </div>
        </SectionCard>
      ) : null}

      {d.functional?.length ? (
        <SectionCard title="Functional Goals">
          <div className="space-y-2">
            {d.functional.map((g, i) => (
              <GoalTemplate key={i} text={g} onSave={edited => setSavedGoals(prev => [...prev, edited])} />
            ))}
          </div>
        </SectionCard>
      ) : null}

      {savedGoals.length > 0 && (
        <SectionCard title="My Custom Goals">
          <div className="space-y-2">
            {savedGoals.map((g, i) => (
              <div key={i} className="flex items-start justify-between gap-2 p-3 bg-green-50 border border-green-100 rounded-lg">
                <p className="text-xs text-slate-700 flex-1">{g}</p>
                <button onClick={() => setSavedGoals(prev => prev.filter((_, j) => j !== i))}
                  className="text-slate-300 hover:text-red-400 transition-colors flex-shrink-0">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Add custom goal */}
      <div className="card p-4">
        <h4 className="text-xs font-semibold text-slate-700 mb-2">Add Custom Goal</h4>
        <textarea className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none mb-2" rows={2}
          placeholder={`Patient will demonstrate [specific outcome] for ${pathologyName} as evidenced by [measure] within [timeframe]…`}
          value={customInput} onChange={e => setCustomInput(e.target.value)} />
        <button onClick={() => { if (customInput.trim()) { setSavedGoals(prev => [...prev, customInput.trim()]); setCustomInput(''); } }}
          disabled={!customInput.trim()}
          className="btn-primary text-xs py-1.5">
          <Plus className="w-3.5 h-3.5 mr-1 inline" />Add Goal
        </button>
      </div>
    </div>
  );
}
