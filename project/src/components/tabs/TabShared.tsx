import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';

export function SectionCard({ title, children, copyable }: {
  title: string;
  children: React.ReactNode;
  copyable?: string;
}) {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!copyable) return;
    await navigator.clipboard.writeText(copyable);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="card mb-4 overflow-hidden">
      <div className="flex items-center bg-slate-50 border-b border-slate-100">
        <button className="flex-1 flex items-center justify-between px-5 py-3 hover:bg-slate-100 transition-colors text-left"
          onClick={() => setOpen(!open)}>
          <span className="font-semibold text-slate-800 text-sm">{title}</span>
          {open ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>
        {copyable && (
          <button onClick={handleCopy}
            title="Copy to EMR clipboard"
            className="flex items-center gap-1.5 px-3 py-3 text-xs text-slate-500 hover:text-primary-600 hover:bg-primary-50 transition-colors border-l border-slate-100 flex-shrink-0">
            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        )}
      </div>
      {open && <div className="px-5 py-4 text-sm text-slate-700 leading-relaxed">{children}</div>}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function buildBulletText(title: string, items: string[]): string {
  return `${title}\n${items.map(i => `  • ${i}`).join('\n')}`;
}
