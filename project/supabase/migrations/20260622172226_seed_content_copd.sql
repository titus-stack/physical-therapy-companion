
-- Seed pathology_content for COPD
DO $$
DECLARE
  v_id uuid;
BEGIN
  SELECT id INTO v_id FROM pathologies WHERE slug = 'copd' LIMIT 1;

  INSERT INTO pathology_content (pathology_id, tab, content) VALUES
  (v_id, 'anatomy', '{
    "overview": "COPD is a preventable, treatable disease with persistent airflow limitation from chronic bronchitis (mucus hypersecretion + airway inflammation) and/or emphysema (alveolar destruction). It is the 3rd leading cause of death worldwide.",
    "anatomy": ["Airways: trachea → bronchi → bronchioles → alveolar ducts → alveoli (gas exchange)","Alveoli: ~70 m² surface area; type I (gas exchange) and type II (surfactant) pneumocytes","Diaphragm: generates 75% of inspiratory force; flattened with hyperinflation in COPD","Accessory muscles: scalenes, SCM, intercostals — recruited with airflow limitation"],
    "physiology": ["Normal spirometry: FEV1/FVC ≥0.70; tidal volume ~500 mL; RR 12–16 bpm","V/Q matching: optimal ratio 0.8","Oxyhemoglobin dissociation curve: SpO2 <90% = significant desaturation"],
    "pathophysiology": ["Emphysema: alveolar wall destruction → loss of elastic recoil → air trapping → barrel chest","Chronic bronchitis: inflammation → mucus hypersecretion → airway obstruction","Airflow limitation: post-BD FEV1/FVC < 0.70 (GOLD diagnostic criterion)","Cor pulmonale: right heart failure from pulmonary hypertension"],
    "etiology": ["Tobacco smoke (80–90% of cases)","Occupational dust/chemicals","Air pollution (biomass fuels)","Alpha-1 antitrypsin deficiency (genetic)"],
    "risk_factors": ["Smoking pack-years > 20","Age > 40","Male sex","Occupational dust/chemical exposure","Recurrent childhood respiratory infections"]
  }'),
  (v_id, 'examination', '{
    "observation": ["Barrel chest: increased AP diameter, raised ribs (chronic hyperinflation)","Pursed-lip breathing: spontaneous PEEP to maintain airway patency","Tripod positioning: fixes shoulder girdle for accessory muscle use","Accessory muscle use (SCM, scalenes) at rest = moderate-severe disease","Clubbing: suggests chronic hypoxemia or co-existing lung disease"],
    "arom_prom": ["Chest expansion (tape at 4th ICS): normal ≥4–5 cm; reduced in barrel chest","Thoracic mobility: assess rotation, lateral flex — often restricted in COPD"],
    "mmt": ["Lower extremity: quadriceps, hip flexors — peripheral muscle wasting common","Handgrip strength: correlates with skeletal muscle mass and prognosis","Diaphragm: abdominal paradox = diaphragmatic weakness"],
    "goniometry": ["Thoracic Rotation: 30–40° each direction (often reduced in barrel chest)","Thoracic Lateral Flexion: 20–30°"],
    "vitals": ["Resting SpO2: should be ≥94%; < 88% = supplemental O2 indication","SpO2 during 6MWT: stop if drops < 88% sustained or > 4% from baseline","HR: monitor during exertion; use Borg RPE + dyspnea (target 3–5/10)","RR: normal 12–16 bpm; > 20 = tachypnea (exacerbation warning)","6-Minute Walk Test (6MWT): gold standard for exercise capacity; MCID = 25–35 m","Spirometry GOLD staging: I (FEV1 ≥80%), II (50–79%), III (30–49%), IV (<30%)"],
    "outcome_measures": ["6-Minute Walk Test (6MWT)","Modified Borg Dyspnea Scale","mMRC Dyspnea Scale","CAT (COPD Assessment Test)","SGRQ","Short Physical Performance Battery"]
  }'),
  (v_id, 'goals', '{
    "short_term": ["Patient will maintain SpO2 ≥90% during light activity within 2 weeks (oximetry).","Patient will demonstrate pursed-lip breathing independently within 1 week.","Patient will ambulate 150 meters on 6MWT without SpO2 < 90% within 2 weeks.","Patient will rate dyspnea ≤3/10 (Borg) with light household activity within 3 weeks."],
    "long_term": ["Patient will improve 6MWT distance by ≥25 meters (MCID) within 8 weeks.","Patient will independently perform 30-min aerobic exercise 3×/week within 10 weeks.","Patient will tolerate 2 flights of stairs with ≤5/10 dyspnea within 10 weeks."],
    "functional": ["Patient will perform grocery shopping (30-min community ambulation) without rest within 10 weeks.","Patient will perform all self-care activities without accessory muscle use within 8 weeks."]
  }'),
  (v_id, 'treatments', '{
    "evidence_summary": "Pulmonary rehabilitation (PR) has Grade A evidence for reducing dyspnea, improving exercise capacity and quality of life. Exercise training is the cornerstone. A complete PR program includes exercise, education, and psychosocial support. Effects persist up to 12–18 months post-program.",
    "manual_therapy": ["Thoracic mobilization: improve chest wall compliance and mobility","Diaphragmatic release and costal mobilization","Cervical/thoracic soft tissue for accessory muscle hypertonicity","Lymphatic drainage for peripheral edema (cor pulmonale)"],
    "therapeutic_exercise": [
      {"name":"Diaphragmatic Breathing","sets":"3–5","reps":"10 breaths","notes":"Supine: hand on abdomen rises on inhale. Foundation of pulmonary rehab."},
      {"name":"Pursed-Lip Breathing","sets":"As needed","reps":"—","notes":"Inhale 2 counts nose, exhale 4 counts pursed lips. Reduces RR, improves gas exchange."},
      {"name":"Treadmill Walking","sets":"1","reps":"20–30 min","notes":"Target Borg dyspnea 3–5/10. Start at 60% 6MWT pace."},
      {"name":"Stationary Cycling","sets":"1","reps":"20–30 min","notes":"Reduces UE accessory muscle use. Preferred for severe disease."},
      {"name":"Resistance Training (LE)","sets":"3","reps":"12–15","notes":"Leg press, knee extension, heel raises. Combats peripheral deconditioning."},
      {"name":"Inspiratory Muscle Training (IMT)","sets":"2","reps":"30 breaths","notes":"Threshold device at 30–50% PImax. Use if PImax < 60 cmH2O."}
    ],
    "modalities": ["Active Cycle of Breathing (ACBT): airway clearance for secretion management","Chest physiotherapy: percussion + postural drainage (acute exacerbations)","Supplemental oxygen during exercise if SpO2 < 88%","Bronchodilator inhaler 15–30 min before exercise session"],
    "education": ["Inhaler technique: proper MDI/spacer/DPI technique is critical","Energy conservation: pacing, task prioritization, assistive devices","Exacerbation action plan: warning signs, when to call physician","Smoking cessation: most effective intervention to slow progression","Nutrition: malnutrition worsens prognosis; maintain adequate protein + calories"],
    "progressions": ["Week 1–2: Education, breathing retraining, low-level ambulation","Week 3–4: Increase walking 5 min/session; introduce resistance training","Week 5–8: 30 min continuous aerobic; full muscle group resistance","Week 9–12: Community integration, self-management, maintenance program"],
    "precautions": ["STOP if SpO2 < 88% sustained during exercise","STOP if Borg dyspnea > 7/10 or respiratory distress","STOP if significant chest pain, hemoptysis, or exacerbation signs","Supplemental O2 must be available during exercise if prescribed"]
  }')
  ON CONFLICT (pathology_id, tab) DO NOTHING;
END $$;
