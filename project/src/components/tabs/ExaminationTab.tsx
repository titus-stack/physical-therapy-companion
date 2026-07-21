import { SectionCard, BulletList } from './TabShared';

interface SpecialTest {
  name: string;
  description: string;
  sensitivity?: string;
  specificity?: string;
}

interface ExaminationData {
  observation?: string[];
  arom_prom?: string[];
  mmt?: string[];
  goniometry?: string[];
  palpation?: string[];
  special_tests?: SpecialTest[];
  vitals?: string[];
  outcome_measures?: string[];
}

export default function ExaminationTab({ data }: { data: Record<string, unknown> }) {
  const d = data as ExaminationData;
  return (
    <div>
      {d.observation?.length ? (
        <SectionCard title="Observation / Postural Assessment">
          <BulletList items={d.observation} />
        </SectionCard>
      ) : null}
      {d.arom_prom?.length ? (
        <SectionCard title="AROM / PROM">
          <BulletList items={d.arom_prom} />
        </SectionCard>
      ) : null}
      {d.mmt?.length ? (
        <SectionCard title="Manual Muscle Testing (MMT)">
          <BulletList items={d.mmt} />
        </SectionCard>
      ) : null}
      {d.goniometry?.length ? (
        <SectionCard title="Goniometry — Normal ROM Values">
          <BulletList items={d.goniometry} />
        </SectionCard>
      ) : null}
      {d.palpation?.length ? (
        <SectionCard title="Palpation Findings">
          <BulletList items={d.palpation} />
        </SectionCard>
      ) : null}
      {d.vitals?.length ? (
        <SectionCard title="Vitals / Systemic Screening">
          <BulletList items={d.vitals} />
        </SectionCard>
      ) : null}
      {d.special_tests?.length ? (
        <SectionCard title="Special Tests">
          <div className="space-y-3">
            {d.special_tests.map((test, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <div className="font-semibold text-slate-800 text-sm">{test.name}</div>
                <p className="text-slate-600 text-xs mt-0.5">{test.description}</p>
                {(test.sensitivity || test.specificity) && (
                  <div className="flex gap-4 text-xs text-slate-500 mt-1.5">
                    {test.sensitivity && <span>Sensitivity: <strong className="text-slate-700">{test.sensitivity}</strong></span>}
                    {test.specificity && <span>Specificity: <strong className="text-slate-700">{test.specificity}</strong></span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </SectionCard>
      ) : null}
      {d.outcome_measures?.length ? (
        <SectionCard title="Outcome Measures">
          <BulletList items={d.outcome_measures} />
        </SectionCard>
      ) : null}
    </div>
  );
}
