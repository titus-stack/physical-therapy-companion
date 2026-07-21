
-- Seed pathology_content for Patellofemoral Pain Syndrome
DO $$
DECLARE
  v_id uuid;
BEGIN
  SELECT id INTO v_id FROM pathologies WHERE slug = 'pfps' LIMIT 1;

  INSERT INTO pathology_content (pathology_id, tab, content) VALUES
  (v_id, 'anatomy', '{
    "overview": "PFPS is anterior knee pain from abnormal patellofemoral contact stress. The most common knee complaint in active individuals, particularly females 15–35 years. Caused by dynamic valgus, hip weakness, and altered patellar tracking.",
    "anatomy": ["Patella: largest sesamoid bone; embedded in quadriceps tendon","Trochlear groove: guides patellar tracking through flexion arc","VMO (vastus medialis obliquus): critical dynamic medial stabilizer","Lateral retinaculum: primary lateral restraint; often tight in PFPS"],
    "pathophysiology": ["Hip abductor weakness → femoral adduction/IR → lateral patellar tracking","Excessive lateral patellar tilt creates focal subchondral stress","Restricted ankle DF increases knee flexion demand at contact","Subchondral bone stress response from repetitive overload"],
    "etiology": ["Hip abductor/ER weakness","Training load errors (rapid mileage increase)","Dynamic knee valgus landing mechanics","Limited ankle dorsiflexion","Anatomical factors: high Q-angle, femoral anteversion"],
    "risk_factors": ["Female sex","Running, jumping, cycling","Rapid training load increase","Restricted ankle DF","Previous PFPS"]
  }'),
  (v_id, 'examination', '{
    "observation": ["Single-leg squat: dynamic valgus (knee drops medially) = hip abductor weakness","Step-down test: contralateral pelvic drop","Patella alta: high-riding patella increases trochlear pressure"],
    "arom_prom": ["Usually full ROM; pain at end-range squatting","Crepitus during flexion/extension (articular surface changes)"],
    "mmt": ["Hip abductors: typically 3–4+/5 on affected side","Hip external rotators: piriformis, gluteus medius","VMO activation and bulk vs. vastus lateralis"],
    "goniometry": ["Knee Flexion: 0–135° (usually normal)","WB Ankle DF: < 10° associated with PFPS","Q-Angle: > 20° females / > 15° males"],
    "palpation": ["Medial patellar facet: tenderness with lateral patellar compression","Lateral retinaculum: often tight/tender","VMO: assess bulk and tone bilaterally"],
    "special_tests": [
      {"name":"Clarke Sign (Patellar Grind)","description":"Compress patella inferiorly, patient contracts quads. Pain = positive.","sensitivity":"39%","specificity":"67%"},
      {"name":"Patellar Apprehension","description":"Lateral patellar glide; apprehension = instability/dislocation history.","sensitivity":"—","specificity":"—"},
      {"name":"Single-Leg Squat","description":"Observe frontal-plane knee motion. Qualitative valgus assessment.","sensitivity":"—","specificity":"—"}
    ],
    "outcome_measures": ["KOOS","AKPS (Anterior Knee Pain Scale)","Single-Leg Hop Test"]
  }'),
  (v_id, 'goals', '{
    "short_term": ["Patient will achieve ≤3/10 pain with stair descent within 3 weeks.","Patient will demonstrate 4+/5 hip abductor MMT bilaterally within 4 weeks.","Patient will perform single-leg squat to 45° without valgus within 4 weeks."],
    "long_term": ["Patient will perform pain-free squat to 90° within 8 weeks.","Patient will return to running without pain within 10–12 weeks.","Patient will demonstrate symmetrical LE mechanics on hop testing within 12 weeks."],
    "functional": ["Patient will ascend/descend stairs without pain within 6 weeks.","Patient will tolerate 30-min recreational activity without symptoms within 10 weeks."]
  }'),
  (v_id, 'treatments', '{
    "evidence_summary": "Strong evidence for combined hip and knee strengthening, especially hip abductor/ER strengthening. Patellar taping (McConnell) provides short-term pain relief. Foot orthoses helpful with excessive pronation. 75–90% resolve with conservative care.",
    "manual_therapy": ["Lateral retinaculum soft tissue mobilization","Medial patellar glides to correct lateral tilt","Patellofemoral taping (McConnell): medial correction for pain control","Hip mobilization if restricted"],
    "therapeutic_exercise": [
      {"name":"Clamshell with Band","sets":"3","reps":"15–20","notes":"Hip ER in sidelying. Primary hip abductor/ER exercise. Essential for PFPS."},
      {"name":"Hip Abduction Sidelying","sets":"3","reps":"15","notes":"Gravity-resisted. Progress to ankle weight. Gluteus medius."},
      {"name":"Step-Up with Hip Cue","sets":"3","reps":"10–12","notes":"8–10 inch step. Eccentric descent. Knee over 2nd toe."},
      {"name":"VMO Squat (0–45°)","sets":"3","reps":"15","notes":"Limited ROM to reduce PFJ stress. Medial quad emphasis."},
      {"name":"TKE with VMO Cue","sets":"3","reps":"15","notes":"Tighten inner thigh cue to facilitate VMO."},
      {"name":"Ankle DF Lunge Stretch","sets":"3","reps":"30 sec","notes":"WB stretch. Improves DF to reduce knee flexion demand."}
    ],
    "modalities": ["McConnell taping: 50–75% pain reduction; use during exercise","Cryotherapy post-exercise","Semi-rigid foot orthoses if excessive pronation"],
    "education": ["Load management: reduce hill running, stairs, deep squatting until pain-free","Knee alignment cues: knees-over-toes, prevent valgus collapse","10% rule for training load increases","Prognosis: favorable with consistent hip + knee strengthening"],
    "progressions": ["Phase I (0–3 wks): pain control, hip activation, patellar taping","Phase II (3–6 wks): progressive hip/quad strengthening, step training","Phase III (6–10 wks): single-leg loading, running prep, sport-specific","Phase IV (10–12+ wks): return to full activity criteria-based"],
    "precautions": ["Avoid deep squatting (>90°) until pain-controlled","Avoid aggressive resisted OKC knee extension early (high PFJ stress)","Rule out patellar tendinopathy, plica, OCD, fat pad impingement"]
  }')
  ON CONFLICT (pathology_id, tab) DO NOTHING;
END $$;
