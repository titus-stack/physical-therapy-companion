
-- Seed pathology_content for Stroke (CVA)
DO $$
DECLARE
  v_id uuid;
BEGIN
  SELECT id INTO v_id FROM pathologies WHERE slug = 'stroke-cva' LIMIT 1;

  INSERT INTO pathology_content (pathology_id, tab, content) VALUES
  (v_id, 'anatomy', '{
    "overview": "Stroke (CVA) is caused by sudden disruption of cerebral blood flow. Ischemic (87%) via thrombosis/embolism; hemorrhagic (13%) via vessel rupture. MCA territory is most commonly affected, producing contralateral hemiplegia.",
    "anatomy": ["MCA: contralateral motor + sensory cortex for face, UE, LE; language (dominant)","ACA: parasagittal motor cortex — contralateral LE predominance","Internal capsule: dense fiber tract — small lesions cause large deficits","Corticospinal tract: primary descending motor pathway"],
    "pathophysiology": ["Ischemic cascade: energy failure → glutamate excitotoxicity → Ca²⁺ influx → cell death","Penumbra: salvageable tissue (10–20 mL/100g/min CBF) — target of thrombolysis","UMN syndrome: initial flaccidity → spasticity, hyperreflexia, clonus","Neuroplasticity: Hebbian plasticity enables cortical reorganization with intensive therapy"],
    "etiology": ["Ischemic: atherothrombotic (large vessel), cardioembolic (AF), lacunar (small vessel)","Hemorrhagic: hypertension, aneurysm, AVM","TIA: symptoms resolve within 24 hours; high early stroke risk"],
    "risk_factors": ["Hypertension (strongest modifiable factor)","Atrial fibrillation","Smoking","Diabetes","Dyslipidemia","Previous stroke/TIA","Obesity"]
  }'),
  (v_id, 'examination', '{
    "observation": ["UE flexor synergy: shoulder depression, elbow flex, forearm pronation, wrist/finger flex","LE extensor synergy: hip ext/adduction/IR, knee ext, PF/inversion (equinovarus)","Pusher syndrome: lateropulsion toward hemiplegic side","Hemispatial neglect: inattention to hemiplegic side","Gait: circumduction, hip hiking, foot drop, vaulting"],
    "arom_prom": ["Assess selective motor control vs. mass synergy patterns","Brunnstrom stages I (flaccid) → VI (near-normal) guide treatment","Monitor at-risk joints: shoulder subluxation, ankle equinus, elbow flexion contracture"],
    "mmt": ["Fugl-Meyer Assessment: gold standard neuromotor assessment (UE + LE)","Modified Ashworth Scale (0–4) for spasticity at shoulder, elbow, wrist, hip, knee, ankle"],
    "goniometry": ["Ankle Dorsiflexion: neutral (0°) required for functional gait","Elbow Extension: at-risk for flexion contracture","Wrist Extension: 20–30° minimum for functional grasp"],
    "vitals": ["BP: permissive HTN acute; chronic target < 140/90 mmHg","HR: dysrhythmia common in acute stroke; cardiac monitoring","SpO2: hypoxia worsens outcomes; target ≥94%","Dysphagia screen: MUST precede oral feeding (aspiration risk)","Cognitive: MMSE/MoCA — affects therapy participation","Depression: PHQ-9 — post-stroke depression in 30% of patients","Fall risk: Berg Balance Scale, TUG, Dynamic Gait Index"],
    "outcome_measures": ["Fugl-Meyer Assessment","Berg Balance Scale","FIM (Functional Independence Measure)","Modified Rankin Scale","Barthel Index","TUG","10-Meter Walk Test","Action Research Arm Test (ARAT)"]
  }'),
  (v_id, 'goals', '{
    "short_term": ["Patient will maintain ≤1/4 Modified Ashworth spasticity in elbow flexors within 2 weeks.","Patient will demonstrate sitting balance Level 3 Berg within 2 weeks.","Patient will transfer supine-to-sit with moderate assistance within 1 week.","Patient will achieve ankle dorsiflexion to neutral passively within 3 weeks."],
    "long_term": ["Patient will ambulate 10 meters independently with appropriate AD within 8 weeks.","Patient will achieve Berg Balance Scale ≥45/56 (low fall risk) within 12 weeks.","Patient will demonstrate FIM Level 6 for lower body dressing within 10 weeks.","Patient will climb 4 stairs with one handrail and supervision within 12 weeks."],
    "functional": ["Patient will perform sit-to-stand independently with AD within 6 weeks.","Patient will perform functional reach ≥25 cm bilaterally within 8 weeks.","Patient will tolerate 20-minute community ambulation with caregiver supervision within 12 weeks."]
  }'),
  (v_id, 'treatments', '{
    "evidence_summary": "Task-specific training with high repetition is the strongest evidence-based intervention for motor recovery. CIMT (Grade A evidence for UE), BWSTT for gait, and mirror therapy show strong evidence. Early intensive rehabilitation improves outcomes; neuroplasticity remains for years post-stroke.",
    "manual_therapy": ["Shoulder subluxation prevention: correct positioning and support at ALL times","PROM: prevent contracture at shoulder, elbow, wrist, ankle","FES: evidence for hand function (NMES) and foot drop (WalkAide, NESS L300)","Neural mobilization: upper/lower extremity neurodynamic techniques"],
    "therapeutic_exercise": [
      {"name":"Task-Specific Practice (CIMT)","sets":"3–6 hrs/day","reps":"High repetition","notes":"Constrain unaffected UE 90% waking hours. Shaping approach."},
      {"name":"Sit-to-Stand Transfers","sets":"3–5","reps":"10–15","notes":"Most functional LE exercise. Progress from raised surface."},
      {"name":"Treadmill (BWSTT)","sets":"1","reps":"20–30 min","notes":"30–40% BWS initially. Facilitates normal gait kinematics."},
      {"name":"Ankle DF Strengthening","sets":"3","reps":"15","notes":"Resisted DF with band. Critical for foot clearance in gait."},
      {"name":"Balance Training (Perturbation)","sets":"3","reps":"30–60 sec","notes":"Reactive + anticipatory balance. Progress static → dynamic."},
      {"name":"Mirror Therapy","sets":"2–3","reps":"10–15 min","notes":"Grade A evidence for UE motor recovery and unilateral neglect."}
    ],
    "modalities": ["Mirror therapy: Grade A evidence for UE recovery and neglect","NMES: wrist/hand extension facilitation","FES foot drop: WalkAide, NESS L300 systems"],
    "education": ["Neuroplasticity: use-it-or-lose-it principle for patient motivation","Fall prevention: home safety assessment, AD use, supervision guidelines","Caregiver training: safe transfers, ROM, positioning","Secondary prevention: HTN management, anticoagulation compliance"],
    "progressions": ["Acute (0–72 hrs): positioning, PROM, bed mobility, sitting tolerance","Early subacute (72 hrs–3 wks): sitting/standing balance, transfers, early gait","Late subacute (3 wks–3 mos): task-specific training, community mobility, ADLs","Chronic (>3 mos): neuroplasticity continues; community re-integration, sport/recreation"],
    "precautions": ["NEVER lift by affected arm — shoulder subluxation/injury risk","Dysphagia: NPO until dysphagia screen completed","DVT prophylaxis: TED stockings, SCDs, anticoagulation for immobility","Orthostatic hypotension: gradual position changes with early mobilization"]
  }')
  ON CONFLICT (pathology_id, tab) DO NOTHING;
END $$;
