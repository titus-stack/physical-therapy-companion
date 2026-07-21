import { TabKey } from '../types';

type PathologyData = Record<TabKey, Record<string, unknown>>;

const db: Record<string, PathologyData> = {
  'Rotator Cuff Tear': {
    anatomy: {
      overview: 'A rotator cuff tear involves partial or full-thickness disruption of one or more rotator cuff tendons. The supraspinatus is most commonly affected, typically in the "critical zone" of poor vascularity ~1 cm from its insertion.',
      anatomy: ['Supraspinatus: supraspinous fossa → greater tubercle; primary abductor 0–15°', 'Infraspinatus: infraspinous fossa → greater tubercle; primary external rotator', 'Teres Minor: lateral scapular border → greater tubercle; assists ER', 'Subscapularis: subscapular fossa → lesser tubercle; primary internal rotator', 'Subacromial space: 9–10 mm normal; bursa reduces cuff–acromion friction', 'Scapulohumeral rhythm: 2:1 glenohumeral-to-scapulothoracic ratio'],
      physiology: ['Rotator cuff compresses humeral head dynamically into glenoid fossa', 'Force couple: deltoid elevation + rotator cuff depression balances joint', 'Critical zone: hypovascular area of supraspinatus predisposes to degenerative tears'],
      pathophysiology: ['Intrinsic degeneration: collagen disorganization, decreased vascularity (age-related)', 'Extrinsic impingement: Type II/III acromion reduces subacromial clearance', 'Partial tears may progress to full-thickness without intervention', 'Chronic tears: progressive muscle atrophy and fatty infiltration'],
      etiology: ['Degenerative wear (most common, peak 55–65 yrs)', 'Acute trauma: FOOSH, forced abduction', 'Repetitive overhead activity: throwing, swimming, tennis', 'Acromial impingement: Type II/III morphology'],
      risk_factors: ['Age > 50', 'Male sex', 'Dominant arm', 'Overhead occupation or sport', 'Smoking', 'Hypercholesterolemia', 'Diabetes mellitus'],
    },
    examination: {
      observation: ['Supraspinatus atrophy: hollowing above spine of scapula', 'Infraspinatus atrophy: hollowing below spine of scapula (massive tear)', 'Scapular winging or dyskinesis during elevation', 'Antalgic guarding: arm held at side with shoulder protracted'],
      arom_prom: ['Painful arc: 60–120° abduction → supraspinatus/impingement', 'Limited active vs. passive elevation suggests significant tear', 'GIRD: glenohumeral IR deficit > 20° is clinically significant'],
      mmt: ['Empty/Full Can: supraspinatus strength (grade + pain)', 'Resisted ER at 0° abduction: infraspinatus isolation', 'Belly Press / Lift-Off: subscapularis isolation', 'Scapular stabilizers: serratus anterior, lower trapezius'],
      goniometry: ['Shoulder Flexion: 0–180°', 'Shoulder Abduction: 0–180°', 'External Rotation (0° abd): 0–60°', 'External Rotation (90° abd): 0–90°', 'Internal Rotation (90° abd): 0–70°'],
      palpation: ['Supraspinatus tendon: with arm in extension/IR at anterior-lateral acromion', 'Greater tubercle footprint: focal insertion tenderness', 'Bicipital groove: LHBT involvement', 'AC joint: distinguish from RTC pathology'],
      special_tests: [
        { name: 'Neer Impingement', description: 'Passive IR + forward flex. Positive = anterior-superior pain.', sensitivity: '72%', specificity: '60%' },
        { name: 'Hawkins-Kennedy', description: '90° forward flex + passive IR. Positive = pain.', sensitivity: '79%', specificity: '59%' },
        { name: 'Empty Can (Jobe)', description: 'Resisted 90° scapular-plane abduction with IR. Weakness/pain = positive.', sensitivity: '69%', specificity: '66%' },
        { name: 'Drop Arm Test', description: 'Cannot slowly lower arm from 90° = positive.', sensitivity: '35%', specificity: '88%' },
        { name: 'Belly Press (Napoleon)', description: 'Elbow drops back when pressing abdomen = subscapularis tear.', sensitivity: '40%', specificity: '98%' },
      ],
      outcome_measures: ['DASH / QuickDASH', 'ASES Score', 'Penn Shoulder Score', 'WOSI'],
    },
    goals: {
      short_term: ['Patient will demonstrate 0/10 pain at rest within 2 weeks (NRS).', 'Patient will achieve active shoulder flexion to 120° without compensatory trunk lean within 3 weeks.', 'Patient will perform HEP with proper technique independently within 1 week.', 'Patient will demonstrate proper scapular positioning during functional tasks within 2 weeks.'],
      long_term: ['Patient will achieve full pain-free shoulder AROM (flex 170°, abd 170°, ER 80°) within 8–12 weeks.', 'Patient will demonstrate 4+/5 rotator cuff MMT bilaterally within 10 weeks.', 'Patient will return to prior level of function (sport/work) without pain within 12 weeks.'],
      functional: ['Patient will reach overhead cabinet (≥120° flex) with ≤2/10 pain within 6 weeks.', 'Patient will perform dressing/grooming independently within 3 weeks.', 'Patient will tolerate 30-minute sustained overhead work within 10 weeks.'],
    },
    treatments: {
      evidence_summary: 'Conservative management (exercise + manual therapy) is effective for partial tears and older patients with full-thickness tears. High-level evidence supports eccentric and progressive rotator cuff strengthening. Surgical repair followed by structured PT indicated for acute full-thickness tears in active patients < 60.',
      manual_therapy: ['Posterior capsule stretching: sleeper stretch, cross-body adduction mobilization', 'Grade III–IV inferior/posterior GH glides for ROM restoration', 'Thoracic spine mobilization/manipulation to improve shoulder mechanics', 'IASTM to supraspinatus and infraspinatus tendons', 'Soft tissue mobilization to periscapular musculature'],
      therapeutic_exercise: [
        { name: 'Pendulum (Codman)', sets: '3', reps: '20 circles each direction', notes: 'Gravity-assisted. Phase I pain control.' },
        { name: 'Sidelying External Rotation', sets: '3', reps: '15', notes: 'Light weight, pillow under arm. Infraspinatus emphasis.' },
        { name: 'ER with Band (0° abd)', sets: '3', reps: '15', notes: 'Slow eccentric return. Progress resistance weekly.' },
        { name: 'Prone Y-T-W', sets: '3', reps: '10 each', notes: 'Lower trap + serratus activation. No weight initially.' },
        { name: 'Sleeper Stretch', sets: '3', reps: '30 sec', notes: 'Posterior capsule. Discontinue if painful.' },
        { name: 'Wall Slide (Scapular Upward Rotation)', sets: '3', reps: '10', notes: 'Foam roller on wall. Serratus anterior facilitation.' },
      ],
      modalities: ['Cryotherapy 15–20 min post-exercise (acute pain + swelling)', 'Ultrasound 1 MHz continuous at 1.0–1.5 W/cm²', 'TENS/NMES for pain modulation and cuff facilitation', 'Dry needling to infraspinatus/upper trapezius trigger points'],
      education: ['Activity modification: avoid repetitive overhead and behind-back motions', 'Posture: forward head / rounded shoulder correction', 'Sleep: avoid lying on affected shoulder; use pillow support', 'Progressive return-to-sport/work criteria and realistic timelines'],
      progressions: ['Phase I (0–3 wks): pain control, passive ROM, scapular stabilization', 'Phase II (3–6 wks): AAROM, light isotonic cuff strengthening', 'Phase III (6–10 wks): dynamic strengthening, proprioception, sport-specific patterns', 'Phase IV (10–12+ wks): return to sport — full strength, full ROM, no pain'],
      precautions: ['Do NOT aggressively force PROM if acute full-thickness tear (surgical consult first)', 'Avoid loading cuff in abducted + IR position (peak impingement zone)', 'Monitor for red flags: significant trauma, complete inability to raise arm', '>3 corticosteroid injections associated with tendon weakening'],
    },
  },

  'Knee Osteoarthritis': {
    anatomy: {
      overview: 'Knee OA is a progressive degenerative joint disease with cartilage breakdown, subchondral bone remodeling, osteophyte formation, and synovial inflammation. The medial tibiofemoral compartment is most commonly affected.',
      anatomy: ['Tibiofemoral joint: medial + lateral compartments with fibrocartilage menisci', 'Articular cartilage: hyaline (2–4 mm), avascular and aneural', 'Menisci: medial (C-shape) and lateral (O-shape); distribute 50–70% of joint load', 'Subchondral bone: mechanical support beneath cartilage; becomes sclerotic in OA'],
      physiology: ['Cartilage composition: 65–80% water, type II collagen, proteoglycans (aggrecan)', 'Chondrocytes maintain ECM under normal compressive load', 'Synovial fluid lubricates joint and provides chondrocyte nutrition'],
      pathophysiology: ['MMPs degrade proteoglycans → cartilage softening and fibrillation', 'Subchondral sclerosis and cyst formation', 'Osteophyte formation at joint margins', 'IL-1 and TNF-α synovitis drives pain and further degradation', 'Joint space narrowing is the radiographic hallmark'],
      etiology: ['Age-related degeneration', 'Previous joint injury (ACL, meniscus)', 'Obesity (each lb = 4 lbs joint load)', 'Varus/valgus malalignment', 'Repetitive occupational loading'],
      risk_factors: ['Age > 50', 'Female sex', 'BMI > 30', 'Previous knee injury', 'Quadriceps weakness', 'Occupational kneeling/squatting'],
    },
    examination: {
      observation: ['Antalgic gait, Trendelenburg, lateral trunk lean (valgus thrust)', 'Varus/valgus deformity at rest and weight-bearing', 'Diffuse swelling (effusion) vs. localized (bursa)', 'VMO and quadriceps atrophy'],
      arom_prom: ['Flexion normal 135°; loss = functional limitation (stairs ~90°, squat ~120°)', 'Extension deficit (flexion contracture) = poor prognosis', 'Capsular pattern: greater loss of flexion than extension', 'End-feel: firm capsular or hard bony block (osteophytes)'],
      mmt: ['Quadriceps: assess for extension lag at end range', 'Hip abductors: weakness contributes to dynamic valgus and OA progression', 'Hip extensors: gluteus maximus weakness alters tibiofemoral loading'],
      goniometry: ['Knee Flexion: 0–135°', 'Knee Extension: 0° (full extension essential for normal gait)', 'Hip Flexion: 0–120°', 'Ankle Dorsiflexion (WB): 10–15° required for normal gait'],
      palpation: ['Medial joint line > lateral tenderness in compartmental OA', 'Patellar facet tenderness: superior, inferior, medial, lateral', 'Popliteal fossa: Baker cyst with chronic OA', 'Effusion: bulge sign, ballottement'],
      special_tests: [
        { name: 'Thessaly Test', description: 'Single-leg stance 20° flex + internal/external rotation. Joint line pain = positive.', sensitivity: '89%', specificity: '97%' },
        { name: 'Patellar Grind', description: 'Compress patella against trochlea. Pain/crepitus = positive.', sensitivity: '39%', specificity: '67%' },
        { name: 'Valgus/Varus Stress Test', description: 'At 0° and 30° flex. Assess collateral integrity.', sensitivity: '—', specificity: '—' },
      ],
      outcome_measures: ['KOOS', 'WOMAC', 'Oxford Knee Score', 'Timed Up and Go (TUG)', '30-Second Sit-to-Stand'],
    },
    goals: {
      short_term: ['Patient will demonstrate ≤3/10 pain with ADLs within 3 weeks (NRS).', 'Patient will achieve knee flexion to 110° within 4 weeks.', 'Patient will demonstrate 4/5 quadriceps strength on affected side within 3 weeks.', 'Patient will ambulate household distances without assistive device within 2 weeks.'],
      long_term: ['Patient will achieve full functional knee ROM (flex 130°, ext 0°) within 8 weeks.', 'Patient will demonstrate 4+/5 LE strength bilaterally within 10 weeks.', 'Patient will ascend/descend 12 stairs with bilateral handrail, ≤2/10 pain within 8 weeks.', 'Patient will walk ≥0.5 miles on level surface without rest within 10 weeks.'],
      functional: ['Patient will transfer sit-to-stand from standard chair without UE assist within 4 weeks.', 'Patient will tolerate 30-minute community ambulation within 10 weeks.', 'Patient will return to recreational activity (golf, gardening) within 12 weeks.'],
    },
    treatments: {
      evidence_summary: 'Strong evidence (Grade A) for land-based and aquatic therapeutic exercise, manual therapy, and weight management. Quadriceps strengthening is the single most evidence-supported intervention for pain reduction and functional improvement. Bracing provides symptomatic relief for unicompartmental OA.',
      manual_therapy: ['Grade III–IV tibiofemoral AP/PA glides for ROM restoration', 'Patellar mobilizations: superior, inferior, medial, lateral glides', 'Patellofemoral taping (McConnell) for pain control', 'Hip and lumbar mobilization to address kinetic chain deficits'],
      therapeutic_exercise: [
        { name: 'Short Arc Quads (SAQ)', sets: '3', reps: '15', notes: 'Towel roll under knee, extend 0–40°. Pain-free range only.' },
        { name: 'Terminal Knee Extension (TKE)', sets: '3', reps: '15', notes: 'Band behind knee. VMO emphasis. Corrects extension lag.' },
        { name: 'Straight Leg Raise', sets: '3', reps: '15', notes: 'Progress to ankle weights. Quad and hip flexor activation.' },
        { name: 'Step-Ups (4–8 inch)', sets: '3', reps: '10 each', notes: 'Control descent (eccentric). Increase step height progressively.' },
        { name: 'Hip Abduction Sidelying', sets: '3', reps: '15', notes: 'Reduces medial compartment loading during gait.' },
        { name: 'Aquatic Walking', sets: '1', reps: '20–30 min', notes: 'Waist-deep = 50% load reduction. Ideal for severe OA.' },
      ],
      modalities: ['Cryotherapy 15–20 min post-exercise', 'TENS/IFC for chronic OA pain modulation', 'Heat before exercise: increase tissue extensibility', 'NMES for quadriceps facilitation in atrophy'],
      education: ['Weight management: each lb lost = 4 lb reduction in knee load', 'Activity modification: low-impact preferred (cycling, swimming, walking)', 'Lateral wedge insoles for medial compartment OA', 'Contralateral cane reduces joint load 40–50%', 'Exercise is the best medicine for OA management'],
      progressions: ['Phase I (0–3 wks): pain control, quad activation, ROM restoration', 'Phase II (3–6 wks): progressive strengthening, proprioception, gait training', 'Phase III (6–10 wks): functional activities, stair training, community ambulation', 'Phase IV (10–12+ wks): return to recreational/sport activity'],
      precautions: ['Avoid high-impact activity during acute flare', 'Monitor for DVT post-arthroplasty: calf pain, swelling, redness', 'High-dose quad loading in acute effusion increases pain', 'Avoid prolonged immobility'],
    },
  },

  'ACL Tear': {
    anatomy: {
      overview: 'The ACL prevents anterior tibial translation and tibial internal rotation. Tears occur most often via non-contact deceleration-pivoting mechanisms. It is the most common serious knee ligament injury in sport.',
      anatomy: ['ACL: posteromedial femoral condyle → tibial plateau (anterior intercondylar area)', 'Two bundles: anteromedial (tight in flexion) + posterolateral (tight in extension)', 'Length ~33 mm; poor vascularity → poor intrinsic healing capacity', 'Restrains 86–91% of anterior tibial translation at 90° flexion', 'Proprioceptive role: Ruffini + GTO endings; neuromuscular deficit after tear'],
      pathophysiology: ['Non-contact mechanism (70%): deceleration, cutting, landing — valgus + IR near extension', 'Contact (30%): direct valgus blow', 'Concurrent injuries: lateral meniscus (acute), medial meniscus (chronic), bone contusions'],
      etiology: ['Non-contact landing/deceleration (most common)', 'Direct contact valgus force', 'Female sex (2–8x higher incidence)', 'Previous ACL injury (ipsilateral or contralateral)'],
      risk_factors: ['Female sex', 'Previous ACL tear', 'Dynamic valgus landing mechanics', 'Narrow intercondylar notch', 'Increased tibial slope', 'Non-participation in neuromuscular prevention programs'],
    },
    examination: {
      observation: ['Acute: hemarthrosis within 2 hours (ACL until proven otherwise)', 'Inability to bear weight acutely', 'Quadriceps atrophy by Week 2–3 (neurogenic inhibition)', 'Dynamic valgus: single-leg squat, step-down assessment'],
      arom_prom: ['Compare bilateral flexion/extension; extension deficit = priority to restore', 'Soft end-feel from effusion; firm with ACL stump fibrosis chronically'],
      mmt: ['Quadriceps: inhibited by pain/effusion; test at 2–4 weeks', 'Hamstrings: H:Q ratio target ≥60% for RTS', 'Hip abductors/ER: assess valgus control capacity'],
      goniometry: ['Knee Flexion: 0–135° (restore fully pre-op and by 6 weeks post-op)', 'Knee Extension: must achieve 0° — extension loss is a devastating complication'],
      palpation: ['Effusion: ballottement, bulge sign', 'Joint lines: medial + lateral (concurrent meniscus)', 'MCL/LCL: rule out multi-ligament involvement', 'Fibular head: posterolateral corner assessment'],
      special_tests: [
        { name: 'Lachman Test', description: '20–30° knee flex, anterior tibial drawer. >5 mm = positive. Gold standard.', sensitivity: '85%', specificity: '94%' },
        { name: 'Anterior Drawer', description: '90° knee flex, anterior force. Less sensitive acutely.', sensitivity: '38%', specificity: '93%' },
        { name: 'Pivot Shift', description: 'IR + valgus during 0→90° flex. Subluxation-reduction = positive.', sensitivity: '32%', specificity: '98%' },
        { name: 'Valgus Stress Test', description: 'At 0° and 30° flex. Assesses MCL integrity.', sensitivity: '—', specificity: '—' },
      ],
      outcome_measures: ['IKDC Score', 'KOOS', 'ACL-RSI (Return to Sport Index)', '4-Hop Test Battery (LSI)', 'Y-Balance Test', 'Quadriceps Index (LSI)'],
    },
    goals: {
      short_term: ['Patient will achieve full knee extension (0°) within 2 weeks of injury/surgery.', 'Patient will demonstrate ≤2/10 pain at rest and ≤4/10 with activity within 3 weeks.', 'Patient will achieve knee flexion to 90° within 2 weeks post-op.', 'Patient will ambulate without assistive device with normalized gait within 4 weeks post-op.'],
      long_term: ['Patient will achieve quadriceps LSI ≥90% within 9 months.', 'Patient will pass 4-hop test battery (LSI ≥90%) prior to RTS.', 'Patient will demonstrate symmetrical DVJ and single-leg squat mechanics without valgus collapse.', 'Patient will return to full sport participation at ≥12 months post-op.'],
      functional: ['Patient will perform single-leg squat to 60° without trunk deviation within 4 months.', 'Patient will perform cutting and deceleration drills at full speed without hesitation within 9 months.', 'Patient will demonstrate ACL-RSI score ≥65 for psychological RTS readiness.'],
    },
    treatments: {
      evidence_summary: 'Criterion-based (not time-based) rehabilitation is essential for safe RTS. Strong evidence for prehabilitation, immediate full extension restoration, neuromuscular training, and hop testing for RTS. Returning before 9 months significantly increases re-injury risk (up to 7x).',
      manual_therapy: ['Patellar mobilizations: prevent post-op scarring and extension loss (Day 1)', 'Grade III–IV knee flexion mobilization: restore full flex by 6–8 weeks', 'Soft tissue: surgical portal scar mobilization', 'Hamstring, calf, and IT band flexibility work'],
      therapeutic_exercise: [
        { name: 'Terminal Knee Extension (TKE)', sets: '3', reps: '15', notes: 'Priority #1 post-op. Restore full extension, VMO activation. Begin Day 1.' },
        { name: 'Quad Sets / SLR', sets: '3', reps: '15', notes: 'Isometric quad activation. Prevent atrophy Week 1–2.' },
        { name: 'Heel Slides', sets: '3', reps: '15', notes: 'Passive knee flexion. Progress to 90° by Week 2.' },
        { name: 'Stationary Cycling', sets: '1', reps: '15–20 min', notes: 'Begin when flex ≥90°. ROM + quad activation without graft strain.' },
        { name: 'Leg Press (0–60° arc)', sets: '3', reps: '10–15', notes: 'CKC squat pattern. 0–60° protects graft from excessive anterior force.' },
        { name: 'Single-Leg Squat Progression', sets: '3', reps: '10', notes: 'Begin unilateral at 3–4 months. Control frontal plane.' },
        { name: 'Plyometric Progression', sets: '3', reps: '10–15', notes: 'Begin after LSI ≥70%. Box drops → bilateral jumps → unilateral reactive.' },
      ],
      modalities: ['Cryotherapy 20 min post-exercise (first 6–8 weeks)', 'NMES quadriceps facilitation: high-intensity evidence for early post-op', 'Blood Flow Restriction (BFR) training: quad hypertrophy at low loads'],
      education: ['9–12 month RTS timeline: explain graft ligamentization biology', 'Peak graft weakness at 6–10 weeks post-op (collagen remodeling)', 'Psychological readiness (ACL-RSI) is a primary RTS barrier', 'Prevention programs (FIFA 11+, PEP): reduce re-injury risk 50%'],
      progressions: ['Phase I (0–2 wks): extension, effusion control, quad activation, ambulation', 'Phase II (2–6 wks): full ROM, progressive quad strengthening, CKC', 'Phase III (6–12 wks): advanced strengthening, proprioception, early sports prep', 'Phase IV (3–6 mos): running, sport-specific conditioning, plyometrics', 'Phase V (6–12 mos): advanced plyometrics, agility, criteria-based RTS'],
      precautions: ['NEVER allow extension contracture — flexion loss is a devastating complication', 'Avoid OKC quad extension 40–0° (high ACL graft strain in early healing)', 'Do NOT RTS without passing hop test battery (LSI ≥90%)', 'Avoid heavy quad loading 6–10 weeks post-op (peak graft vulnerability)'],
    },
  },

  'COPD': {
    anatomy: {
      overview: 'COPD is a preventable, treatable disease with persistent airflow limitation from chronic bronchitis (mucus hypersecretion + airway inflammation) and/or emphysema (alveolar destruction). It is the 3rd leading cause of death worldwide.',
      anatomy: ['Airways: trachea → bronchi → bronchioles → alveolar ducts → alveoli (gas exchange)', 'Alveoli: ~70 m² surface area; type I (gas exchange) and type II (surfactant) pneumocytes', 'Diaphragm: generates 75% of inspiratory force; flattened with hyperinflation in COPD', 'Accessory muscles: scalenes, SCM, intercostals — recruited with airflow limitation'],
      physiology: ['Normal spirometry: FEV1/FVC ≥0.70; tidal volume ~500 mL; RR 12–16 bpm', 'V/Q matching: optimal ratio 0.8', 'Oxyhemoglobin dissociation curve: SpO2 <90% = significant desaturation'],
      pathophysiology: ['Emphysema: alveolar wall destruction → loss of elastic recoil → air trapping → barrel chest', 'Chronic bronchitis: inflammation → mucus hypersecretion → airway obstruction', 'Airflow limitation: post-BD FEV1/FVC < 0.70 (GOLD diagnostic criterion)', 'Cor pulmonale: right heart failure from pulmonary hypertension'],
      etiology: ['Tobacco smoke (80–90% of cases)', 'Occupational dust/chemicals', 'Air pollution (biomass fuels)', 'Alpha-1 antitrypsin deficiency (genetic)'],
      risk_factors: ['Smoking pack-years > 20', 'Age > 40', 'Male sex', 'Occupational dust/chemical exposure', 'Recurrent childhood respiratory infections'],
    },
    examination: {
      observation: ['Barrel chest: increased AP diameter, raised ribs (chronic hyperinflation)', 'Pursed-lip breathing: spontaneous PEEP to maintain airway patency', 'Tripod positioning: fixes shoulder girdle for accessory muscle use', 'Accessory muscle use (SCM, scalenes) at rest = moderate-severe disease', 'Clubbing: suggests chronic hypoxemia or co-existing lung disease'],
      arom_prom: ['Chest expansion (tape at 4th ICS): normal ≥4–5 cm; reduced in barrel chest', 'Thoracic mobility: assess rotation, lateral flex — often restricted in COPD'],
      mmt: ['Lower extremity: quadriceps, hip flexors — peripheral muscle wasting common', 'Handgrip strength: correlates with skeletal muscle mass and prognosis', 'Diaphragm: abdominal paradox = diaphragmatic weakness'],
      goniometry: ['Thoracic Rotation: 30–40° each direction (often reduced in barrel chest)', 'Thoracic Lateral Flexion: 20–30°'],
      vitals: ['Resting SpO2: should be ≥94%; < 88% = supplemental O2 indication', 'SpO2 during 6MWT: stop if drops < 88% sustained or > 4% from baseline', 'HR: monitor during exertion; use Borg RPE + dyspnea (target 3–5/10)', 'RR: normal 12–16 bpm; > 20 = tachypnea (exacerbation warning)', '6-Minute Walk Test (6MWT): gold standard for exercise capacity; MCID = 25–35 m', 'Spirometry GOLD staging: I (FEV1 ≥80%), II (50–79%), III (30–49%), IV (<30%)'],
      outcome_measures: ['6-Minute Walk Test (6MWT)', 'Modified Borg Dyspnea Scale', 'mMRC Dyspnea Scale', 'CAT (COPD Assessment Test)', 'SGRQ', 'Short Physical Performance Battery'],
    },
    goals: {
      short_term: ['Patient will maintain SpO2 ≥90% during light activity within 2 weeks (oximetry).', 'Patient will demonstrate pursed-lip breathing independently within 1 week.', 'Patient will ambulate 150 meters on 6MWT without SpO2 < 90% within 2 weeks.', 'Patient will rate dyspnea ≤3/10 (Borg) with light household activity within 3 weeks.'],
      long_term: ['Patient will improve 6MWT distance by ≥25 meters (MCID) within 8 weeks.', 'Patient will independently perform 30-min aerobic exercise 3×/week within 10 weeks.', 'Patient will tolerate 2 flights of stairs with ≤5/10 dyspnea within 10 weeks.'],
      functional: ['Patient will perform grocery shopping (30-min community ambulation) without rest within 10 weeks.', 'Patient will perform all self-care activities without accessory muscle use within 8 weeks.'],
    },
    treatments: {
      evidence_summary: 'Pulmonary rehabilitation (PR) has Grade A evidence for reducing dyspnea, improving exercise capacity and quality of life. Exercise training is the cornerstone. A complete PR program includes exercise, education, and psychosocial support. Effects persist up to 12–18 months post-program.',
      manual_therapy: ['Thoracic mobilization: improve chest wall compliance and mobility', 'Diaphragmatic release and costal mobilization', 'Cervical/thoracic soft tissue for accessory muscle hypertonicity', 'Lymphatic drainage for peripheral edema (cor pulmonale)'],
      therapeutic_exercise: [
        { name: 'Diaphragmatic Breathing', sets: '3–5', reps: '10 breaths', notes: 'Supine: hand on abdomen rises on inhale. Foundation of pulmonary rehab.' },
        { name: 'Pursed-Lip Breathing', sets: 'As needed', reps: '—', notes: 'Inhale 2 counts nose, exhale 4 counts pursed lips. Reduces RR, improves gas exchange.' },
        { name: 'Treadmill Walking', sets: '1', reps: '20–30 min', notes: 'Target Borg dyspnea 3–5/10. Start at 60% 6MWT pace.' },
        { name: 'Stationary Cycling', sets: '1', reps: '20–30 min', notes: 'Reduces UE accessory muscle use. Preferred for severe disease.' },
        { name: 'Resistance Training (LE)', sets: '3', reps: '12–15', notes: 'Leg press, knee extension, heel raises. Combats peripheral deconditioning.' },
        { name: 'Inspiratory Muscle Training (IMT)', sets: '2', reps: '30 breaths', notes: 'Threshold device at 30–50% PImax. Use if PImax < 60 cmH2O.' },
      ],
      modalities: ['Active Cycle of Breathing (ACBT): airway clearance for secretion management', 'Chest physiotherapy: percussion + postural drainage (acute exacerbations)', 'Supplemental oxygen during exercise if SpO2 < 88%', 'Bronchodilator inhaler 15–30 min before exercise session'],
      education: ['Inhaler technique: proper MDI/spacer/DPI technique is critical', 'Energy conservation: pacing, task prioritization, assistive devices', 'Exacerbation action plan: warning signs, when to call physician', 'Smoking cessation: most effective intervention to slow progression', 'Nutrition: malnutrition worsens prognosis; maintain adequate protein + calories'],
      progressions: ['Week 1–2: Education, breathing retraining, low-level ambulation', 'Week 3–4: Increase walking 5 min/session; introduce resistance training', 'Week 5–8: 30 min continuous aerobic; full muscle group resistance', 'Week 9–12: Community integration, self-management, maintenance program'],
      precautions: ['STOP if SpO2 < 88% sustained during exercise', 'STOP if Borg dyspnea > 7/10 or respiratory distress', 'STOP if significant chest pain, hemoptysis, or exacerbation signs', 'Supplemental O2 must be available during exercise if prescribed'],
    },
  },

  'Stroke (CVA)': {
    anatomy: {
      overview: 'Stroke (CVA) is caused by sudden disruption of cerebral blood flow. Ischemic (87%) via thrombosis/embolism; hemorrhagic (13%) via vessel rupture. MCA territory is most commonly affected, producing contralateral hemiplegia.',
      anatomy: ['MCA: contralateral motor + sensory cortex for face, UE, LE; language (dominant)', 'ACA: parasagittal motor cortex — contralateral LE predominance', 'Internal capsule: dense fiber tract — small lesions cause large deficits', 'Corticospinal tract: primary descending motor pathway'],
      pathophysiology: ['Ischemic cascade: energy failure → glutamate excitotoxicity → Ca²⁺ influx → cell death', 'Penumbra: salvageable tissue (10–20 mL/100g/min CBF) — target of thrombolysis', 'UMN syndrome: initial flaccidity → spasticity, hyperreflexia, clonus', 'Neuroplasticity: Hebbian plasticity enables cortical reorganization with intensive therapy'],
      etiology: ['Ischemic: atherothrombotic (large vessel), cardioembolic (AF), lacunar (small vessel)', 'Hemorrhagic: hypertension, aneurysm, AVM', 'TIA: symptoms resolve within 24 hours; high early stroke risk'],
      risk_factors: ['Hypertension (strongest modifiable factor)', 'Atrial fibrillation', 'Smoking', 'Diabetes', 'Dyslipidemia', 'Previous stroke/TIA', 'Obesity'],
    },
    examination: {
      observation: ['UE flexor synergy: shoulder depression, elbow flex, forearm pronation, wrist/finger flex', 'LE extensor synergy: hip ext/adduction/IR, knee ext, PF/inversion (equinovarus)', 'Pusher syndrome: lateropulsion toward hemiplegic side', 'Hemispatial neglect: inattention to hemiplegic side', 'Gait: circumduction, hip hiking, foot drop, vaulting'],
      arom_prom: ['Assess selective motor control vs. mass synergy patterns', 'Brunnstrom stages I (flaccid) → VI (near-normal) guide treatment', 'Monitor at-risk joints: shoulder subluxation, ankle equinus, elbow flexion contracture'],
      mmt: ['Fugl-Meyer Assessment: gold standard neuromotor assessment (UE + LE)', 'Modified Ashworth Scale (0–4) for spasticity at shoulder, elbow, wrist, hip, knee, ankle'],
      goniometry: ['Ankle Dorsiflexion: neutral (0°) required for functional gait', 'Elbow Extension: at-risk for flexion contracture', 'Wrist Extension: 20–30° minimum for functional grasp'],
      vitals: ['BP: permissive HTN acute; chronic target < 140/90 mmHg', 'HR: dysrhythmia common in acute stroke; cardiac monitoring', 'SpO2: hypoxia worsens outcomes; target ≥94%', 'Dysphagia screen: MUST precede oral feeding (aspiration risk)', 'Cognitive: MMSE/MoCA — affects therapy participation', 'Depression: PHQ-9 — post-stroke depression in 30% of patients', 'Fall risk: Berg Balance Scale, TUG, Dynamic Gait Index'],
      outcome_measures: ['Fugl-Meyer Assessment', 'Berg Balance Scale', 'FIM (Functional Independence Measure)', 'Modified Rankin Scale', 'Barthel Index', 'TUG', '10-Meter Walk Test', 'Action Research Arm Test (ARAT)'],
    },
    goals: {
      short_term: ['Patient will maintain ≤1/4 Modified Ashworth spasticity in elbow flexors within 2 weeks.', 'Patient will demonstrate sitting balance Level 3 Berg within 2 weeks.', 'Patient will transfer supine-to-sit with moderate assistance within 1 week.', 'Patient will achieve ankle dorsiflexion to neutral passively within 3 weeks.'],
      long_term: ['Patient will ambulate 10 meters independently with appropriate AD within 8 weeks.', 'Patient will achieve Berg Balance Scale ≥45/56 (low fall risk) within 12 weeks.', 'Patient will demonstrate FIM Level 6 for lower body dressing within 10 weeks.', 'Patient will climb 4 stairs with one handrail and supervision within 12 weeks.'],
      functional: ['Patient will perform sit-to-stand independently with AD within 6 weeks.', 'Patient will perform functional reach ≥25 cm bilaterally within 8 weeks.', 'Patient will tolerate 20-minute community ambulation with caregiver supervision within 12 weeks.'],
    },
    treatments: {
      evidence_summary: 'Task-specific training with high repetition is the strongest evidence-based intervention for motor recovery. CIMT (Grade A evidence for UE), BWSTT for gait, and mirror therapy show strong evidence. Early intensive rehabilitation improves outcomes; neuroplasticity remains for years post-stroke.',
      manual_therapy: ['Shoulder subluxation prevention: correct positioning and support at ALL times', 'PROM: prevent contracture at shoulder, elbow, wrist, ankle', 'FES: evidence for hand function (NMES) and foot drop (WalkAide, NESS L300)', 'Neural mobilization: upper/lower extremity neurodynamic techniques'],
      therapeutic_exercise: [
        { name: 'Task-Specific Practice (CIMT)', sets: '3–6 hrs/day', reps: 'High repetition', notes: 'Constrain unaffected UE 90% waking hours. Shaping approach.' },
        { name: 'Sit-to-Stand Transfers', sets: '3–5', reps: '10–15', notes: 'Most functional LE exercise. Progress from raised surface.' },
        { name: 'Treadmill (BWSTT)', sets: '1', reps: '20–30 min', notes: '30–40% BWS initially. Facilitates normal gait kinematics.' },
        { name: 'Ankle DF Strengthening', sets: '3', reps: '15', notes: 'Resisted DF with band. Critical for foot clearance in gait.' },
        { name: 'Balance Training (Perturbation)', sets: '3', reps: '30–60 sec', notes: 'Reactive + anticipatory balance. Progress static → dynamic.' },
        { name: 'Mirror Therapy', sets: '2–3', reps: '10–15 min', notes: 'Grade A evidence for UE motor recovery and unilateral neglect.' },
      ],
      modalities: ['Mirror therapy: Grade A evidence for UE recovery and neglect', 'NMES: wrist/hand extension facilitation', 'FES foot drop: WalkAide, NESS L300 systems'],
      education: ['Neuroplasticity: use-it-or-lose-it principle for patient motivation', 'Fall prevention: home safety assessment, AD use, supervision guidelines', 'Caregiver training: safe transfers, ROM, positioning', 'Secondary prevention: HTN management, anticoagulation compliance'],
      progressions: ['Acute (0–72 hrs): positioning, PROM, bed mobility, sitting tolerance', 'Early subacute (72 hrs–3 wks): sitting/standing balance, transfers, early gait', 'Late subacute (3 wks–3 mos): task-specific training, community mobility, ADLs', 'Chronic (>3 mos): neuroplasticity continues; community re-integration, sport/recreation'],
      precautions: ['NEVER lift by affected arm — shoulder subluxation/injury risk', 'Dysphagia: NPO until dysphagia screen completed', 'DVT prophylaxis: TED stockings, SCDs, anticoagulation for immobility', 'Orthostatic hypotension: gradual position changes with early mobilization'],
    },
  },

  'Adhesive Capsulitis': {
    anatomy: {
      overview: 'Adhesive capsulitis (frozen shoulder) is idiopathic progressive fibrotic contracture of the GH joint capsule occurring in 3 phases: Freezing (painful), Frozen (stiff), Thawing (resolving). Resolution can take 12–42 months.',
      anatomy: ['GH joint capsule: passive stability; IGHL = primary restraint most involved', 'Rotator interval: between supraspinatus and subscapularis; obliterated in frozen shoulder', 'Axillary recess: inferior fold; loss → restricted ER and abduction'],
      pathophysiology: ['Fibroblast proliferation and Type III collagen deposition → capsular thickening', 'Phase 1 (2–9 months): synovitis, pain, early ROM loss', 'Phase 2 (4–12 months): fibroplasia + contracture; stiffness predominates', 'Phase 3 (5–24 months): spontaneous fibrous resorption, gradual ROM recovery', 'Associated with diabetes (bilateral in 40%), thyroid disease, cardiac disease'],
      etiology: ['Primary (idiopathic)', 'Secondary: post-immobilization, post-surgery, post-fracture, diabetes'],
      risk_factors: ['Age 40–60', 'Female sex', 'Diabetes (strongest association)', 'Thyroid disorders', 'Prolonged immobilization'],
    },
    examination: {
      observation: ['Limited arm swing on affected side during gait', 'Shoulder held protracted and elevated (guarding)', 'Compensatory trunk lean during abduction'],
      arom_prom: ['Capsular pattern: ER > ABD > IR (greatest loss of external rotation)', 'AROM ≈ PROM (restriction is fibrotic, not strength-based)', 'ER at 0°: often < 30° (normal: 60–90°)'],
      mmt: ['Strength preserved but pain-limited in acute phase', 'Scapular stabilizers often inhibited from disuse'],
      goniometry: ['ER at 0°: typically 10–40°', 'Abduction: typically 60–100°', 'Forward Flexion: typically 90–120°', 'IR (hand behind back): severely restricted'],
      palpation: ['Anterior capsule/coracohumeral ligament tenderness', 'Rotator interval tenderness just lateral to coracoid', 'No focal bony tenderness (differentiates from RTC pathology)'],
      special_tests: [
        { name: 'ER Deficit Test', description: 'Compare bilateral ER at 0° abduction. >50% loss vs. contralateral = positive.', sensitivity: '—', specificity: '—' },
        { name: 'Apley Scratch Test', description: 'Assess composite ROM. Inability to reach behind head or back.', sensitivity: '—', specificity: '—' },
      ],
      outcome_measures: ['DASH', 'ASES', 'SPADI (Shoulder Pain and Disability Index)'],
    },
    goals: {
      short_term: ['Patient will achieve ≤4/10 pain at rest within 3 weeks.', 'Patient will demonstrate ER > 30° at 0° abduction within 4 weeks.', 'Patient will perform self-stretching program independently within 1 week.'],
      long_term: ['Patient will achieve ER ≥ 60° at 0° abduction within 12 weeks.', 'Patient will achieve shoulder flexion ≥ 150° within 16 weeks.', 'Patient will perform all overhead ADLs without pain within 16 weeks.'],
      functional: ['Patient will reach overhead cabinet within 12 weeks.', 'Patient will achieve pain-free dressing/grooming within 8 weeks.'],
    },
    treatments: {
      evidence_summary: 'Corticosteroid injections provide short-term pain relief (Phase 1). Stretching-based PT is the cornerstone. MUA and hydrodilatation are options for refractory Phase 2. Natural history generally favorable over 12–42 months.',
      manual_therapy: ['Grade I–II oscillations (acute/painful phase) for pain modulation', 'Grade III–IV inferior GH glides: ER and abduction restoration', 'Grade III–IV posterior GH glides: IR restoration', 'Anterior GH mobilizations for flexion', 'High-grade end-range sustained stretching in frozen phase'],
      therapeutic_exercise: [
        { name: 'Pendulum (Codman)', sets: '3', reps: '20 circles', notes: 'Gravity-assisted distraction. Begin in freezing phase.' },
        { name: 'ER Capsular Stretch (doorway)', sets: '3', reps: '30 sec', notes: 'Elbow at side. Gentle sustained external rotation stretch.' },
        { name: 'Sleeper Stretch', sets: '3', reps: '30 sec', notes: 'IR stretch in sidelying. Progress to cross-body adduction.' },
        { name: 'Shoulder Pulleys (AAROM)', sets: '3', reps: '15', notes: 'Unaffected arm assists. Avoid shrug compensation.' },
        { name: 'Towel IR Stretch', sets: '3', reps: '30 sec', notes: 'Towel behind back; unaffected arm lifts affected into IR.' },
      ],
      modalities: ['Heat before stretching: increases capsular extensibility', 'Cryotherapy post-treatment: 15 min pain control', 'TENS: pain modulation in acute/freezing phase'],
      education: ['Natural history: most resolve in 12–42 months', 'Phase-specific expectations: set realistic milestones', 'Diabetes management: tighter glycemic control = better outcomes', 'Consistent daily home stretching is essential for recovery'],
      progressions: ['Phase 1 (Freezing): pain control, Grade I–II mobs, gentle AAROM', 'Phase 2 (Frozen): aggressive Grade III–IV mobs, sustained stretching', 'Phase 3 (Thawing): progressive strengthening, full ROM restoration'],
      precautions: ['Avoid aggressive forced ROM in acute/freezing phase (worsens inflammation)', 'Monitor for labral or RTC injury if symptoms do not fit capsular pattern', 'Consider medical referral if unresponsive at 3–6 months'],
    },
  },

  'Patellofemoral Pain Syndrome': {
    anatomy: {
      overview: 'PFPS is anterior knee pain from abnormal patellofemoral contact stress. The most common knee complaint in active individuals, particularly females 15–35 years. Caused by dynamic valgus, hip weakness, and altered patellar tracking.',
      anatomy: ['Patella: largest sesamoid bone; embedded in quadriceps tendon', 'Trochlear groove: guides patellar tracking through flexion arc', 'VMO (vastus medialis obliquus): critical dynamic medial stabilizer', 'Lateral retinaculum: primary lateral restraint; often tight in PFPS'],
      pathophysiology: ['Hip abductor weakness → femoral adduction/IR → lateral patellar tracking', 'Excessive lateral patellar tilt creates focal subchondral stress', 'Restricted ankle DF increases knee flexion demand at contact', 'Subchondral bone stress response from repetitive overload'],
      etiology: ['Hip abductor/ER weakness', 'Training load errors (rapid mileage increase)', 'Dynamic knee valgus landing mechanics', 'Limited ankle dorsiflexion', 'Anatomical factors: high Q-angle, femoral anteversion'],
      risk_factors: ['Female sex', 'Running, jumping, cycling', 'Rapid training load increase', 'Restricted ankle DF', 'Previous PFPS'],
    },
    examination: {
      observation: ['Single-leg squat: dynamic valgus (knee drops medially) = hip abductor weakness', 'Step-down test: contralateral pelvic drop', 'Patella alta: high-riding patella increases trochlear pressure'],
      arom_prom: ['Usually full ROM; pain at end-range squatting', 'Crepitus during flexion/extension (articular surface changes)'],
      mmt: ['Hip abductors: typically 3–4+/5 on affected side', 'Hip external rotators: piriformis, gluteus medius', 'VMO activation and bulk vs. vastus lateralis'],
      goniometry: ['Knee Flexion: 0–135° (usually normal)', 'WB Ankle DF: < 10° associated with PFPS', 'Q-Angle: > 20° females / > 15° males'],
      palpation: ['Medial patellar facet: tenderness with lateral patellar compression', 'Lateral retinaculum: often tight/tender', 'VMO: assess bulk and tone bilaterally'],
      special_tests: [
        { name: 'Clarke Sign (Patellar Grind)', description: 'Compress patella inferiorly, patient contracts quads. Pain = positive.', sensitivity: '39%', specificity: '67%' },
        { name: 'Patellar Apprehension', description: 'Lateral patellar glide; apprehension = instability/dislocation history.', sensitivity: '—', specificity: '—' },
        { name: 'Single-Leg Squat', description: 'Observe frontal-plane knee motion. Qualitative valgus assessment.', sensitivity: '—', specificity: '—' },
      ],
      outcome_measures: ['KOOS', 'AKPS (Anterior Knee Pain Scale)', 'Single-Leg Hop Test'],
    },
    goals: {
      short_term: ['Patient will achieve ≤3/10 pain with stair descent within 3 weeks.', 'Patient will demonstrate 4+/5 hip abductor MMT bilaterally within 4 weeks.', 'Patient will perform single-leg squat to 45° without valgus within 4 weeks.'],
      long_term: ['Patient will perform pain-free squat to 90° within 8 weeks.', 'Patient will return to running without pain within 10–12 weeks.', 'Patient will demonstrate symmetrical LE mechanics on hop testing within 12 weeks.'],
      functional: ['Patient will ascend/descend stairs without pain within 6 weeks.', 'Patient will tolerate 30-min recreational activity without symptoms within 10 weeks.'],
    },
    treatments: {
      evidence_summary: 'Strong evidence for combined hip and knee strengthening, especially hip abductor/ER strengthening. Patellar taping (McConnell) provides short-term pain relief. Foot orthoses helpful with excessive pronation. 75–90% resolve with conservative care.',
      manual_therapy: ['Lateral retinaculum soft tissue mobilization', 'Medial patellar glides to correct lateral tilt', 'Patellofemoral taping (McConnell): medial correction for pain control', 'Hip mobilization if restricted'],
      therapeutic_exercise: [
        { name: 'Clamshell with Band', sets: '3', reps: '15–20', notes: 'Hip ER in sidelying. Primary hip abductor/ER exercise. Essential for PFPS.' },
        { name: 'Hip Abduction Sidelying', sets: '3', reps: '15', notes: 'Gravity-resisted. Progress to ankle weight. Gluteus medius.' },
        { name: 'Step-Up with Hip Cue', sets: '3', reps: '10–12', notes: '8–10 inch step. Eccentric descent. Knee over 2nd toe.' },
        { name: 'VMO Squat (0–45°)', sets: '3', reps: '15', notes: 'Limited ROM to reduce PFJ stress. Medial quad emphasis.' },
        { name: 'TKE with VMO Cue', sets: '3', reps: '15', notes: '"Tighten inner thigh" cue to facilitate VMO.' },
        { name: 'Ankle DF Lunge Stretch', sets: '3', reps: '30 sec', notes: 'WB stretch. Improves DF to reduce knee flexion demand.' },
      ],
      modalities: ['McConnell taping: 50–75% pain reduction; use during exercise', 'Cryotherapy post-exercise', 'Semi-rigid foot orthoses if excessive pronation'],
      education: ['Load management: reduce hill running, stairs, deep squatting until pain-free', 'Knee alignment cues: knees-over-toes, prevent valgus collapse', '10% rule for training load increases', 'Prognosis: favorable with consistent hip + knee strengthening'],
      progressions: ['Phase I (0–3 wks): pain control, hip activation, patellar taping', 'Phase II (3–6 wks): progressive hip/quad strengthening, step training', 'Phase III (6–10 wks): single-leg loading, running prep, sport-specific', 'Phase IV (10–12+ wks): return to full activity criteria-based'],
      precautions: ['Avoid deep squatting (>90°) until pain-controlled', 'Avoid aggressive resisted OKC knee extension early (high PFJ stress)', 'Rule out patellar tendinopathy, plica, OCD, fat pad impingement'],
    },
  },
};

const fallback: Record<TabKey, Record<string, unknown>> = {
  anatomy: {
    overview: 'Clinical content for this condition. Add your knowledge using the Clinical Pearls section below.',
    anatomy: ['Review relevant anatomical structures, origins, insertions, innervation, and vascularity'],
    pathophysiology: ['Understand the mechanism of injury or disease process and contributing biomechanical factors'],
  },
  examination: {
    observation: ['Observe posture, deformity, swelling, atrophy, skin changes'],
    arom_prom: ['Document bilateral ROM; note pain, end-feel, and movement quality'],
    mmt: ['Grade strength 0–5 in key muscle groups; compare bilaterally'],
    goniometry: ['Document ROM with goniometer; reference normal values'],
    palpation: ['Systematic palpation of bony landmarks and soft tissues'],
    special_tests: [],
  },
  goals: {
    short_term: ['Patient will achieve [specific outcome] within [timeframe] as measured by [tool].'],
    long_term: ['Patient will return to [prior level of function] within [timeframe].'],
    functional: ['Patient will perform [functional activity] independently within [timeframe].'],
  },
  treatments: {
    evidence_summary: 'Apply evidence-based interventions tailored to this patient\'s presentation and goals.',
    manual_therapy: ['Apply appropriate joint and soft tissue techniques based on examination findings'],
    therapeutic_exercise: [{ name: 'Individualized Exercise Program', sets: '3', reps: '10–15', notes: 'Based on patient presentation and functional goals.' }],
    education: ['Patient education on condition, prognosis, and self-management strategies'],
    precautions: ['Document precautions and contraindications relevant to this patient'],
  },
};

export function getDefaultContent(pathologyName: string, tab: TabKey): Record<string, unknown> {
  return db[pathologyName]?.[tab] ?? fallback[tab];
}
