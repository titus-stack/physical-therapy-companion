import { SectionCard, BulletList } from './TabShared';

interface AnatomyData {
  overview?: string;
  anatomy?: string[];
  physiology?: string[];
  pathophysiology?: string[];
  etiology?: string[];
  risk_factors?: string[];
}

export default function AnatomyTab({ data }: { data: Record<string, unknown> }) {
  const d = data as AnatomyData;
  return (
    <div>
      {d.overview && (
        <div className="card p-4 mb-4 bg-primary-50 border-primary-100">
          <p className="text-sm text-slate-700 leading-relaxed">{d.overview}</p>
        </div>
      )}
      {d.anatomy?.length ? (
        <SectionCard title="Relevant Anatomy">
          <BulletList items={d.anatomy} />
        </SectionCard>
      ) : null}
      {d.physiology?.length ? (
        <SectionCard title="Normal Physiology">
          <BulletList items={d.physiology} />
        </SectionCard>
      ) : null}
      {d.pathophysiology?.length ? (
        <SectionCard title="Pathophysiology">
          <BulletList items={d.pathophysiology} />
        </SectionCard>
      ) : null}
      {d.etiology?.length ? (
        <SectionCard title="Etiology / Mechanism">
          <BulletList items={d.etiology} />
        </SectionCard>
      ) : null}
      {d.risk_factors?.length ? (
        <SectionCard title="Risk Factors">
          <BulletList items={d.risk_factors} />
        </SectionCard>
      ) : null}
    </div>
  );
}
