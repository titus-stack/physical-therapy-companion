
-- Seed pathology_content for ACL Tear
DO $$
DECLARE
  v_id uuid;
BEGIN
  SELECT id INTO v_id FROM pathologies WHERE slug = 'acl-tear' LIMIT 1;

  INSERT INTO pathology_content (pathology_id, tab, content) VALUES
  (v_id, 'anatomy', '{
    "overview": "The ACL prevents anterior tibial translation and tibial internal rotation. Tears occur most often via non-contact deceleration-pivoting mechanisms. It is the most common serious knee ligament injury in sport.",
    "anatomy": ["ACL: posteromedial femoral condyle → tibial plateau (anterior intercondylar area)","Two bundles: anteromedial (tight in flexion) + posterolateral (tight in extension)","Length ~33 mm; poor vascularity → poor intrinsic healing capacity","Restrains 86–91% of anterior tibial translation at 90° flexion","Proprioceptive role: Ruffini + GTO endings; neuromuscular deficit after tear"],
    "pathophysiology": ["Non-contact mechanism (70%): deceleration, cutting, landing — valgus + IR near extension","Contact (30%): direct valgus blow","Concurrent injuries: lateral meniscus (acute), medial meniscus (chronic), bone contusions"],
    "etiology": ["Non-contact landing/deceleration (most common)","Direct contact valgus force","Female sex (2–8x higher incidence)","Previous ACL injury (ipsilateral or contralateral)"],
    "risk_factors": ["Female sex","Previous ACL tear","Dynamic valgus landing mechanics","Narrow intercondylar notch","Increased tibial slope","Non-participation in neuromuscular prevention programs"]
  }'),
  (v_id, 'examination', '{
    "observation": ["Acute: hemarthrosis within 2 hours (ACL until proven otherwise)","Inability to bear weight acutely","Quadriceps atrophy by Week 2–3 (neurogenic inhibition)","Dynamic valgus: single-leg squat, step-down assessment"],
    "arom_prom": ["Compare bilateral flexion/extension; extension deficit = priority to restore","Soft end-feel from effusion; firm with ACL stump fibrosis chronically"],
    "mmt": ["Quadriceps: inhibited by pain/effusion; test at 2–4 weeks","Hamstrings: H:Q ratio target ≥60% for RTS","Hip abductors/ER: assess valgus control capacity"],
    "goniometry": ["Knee Flexion: 0–135° (restore fully pre-op and by 6 weeks post-op)","Knee Extension: must achieve 0° — extension loss is a devastating complication"],
    "palpation": ["Effusion: ballottement, bulge sign","Joint lines: medial + lateral (concurrent meniscus)","MCL/LCL: rule out multi-ligament involvement","Fibular head: posterolateral corner assessment"],
    "special_tests": [
      {"name":"Lachman Test","description":"20–30° knee flex, anterior tibial drawer. >5 mm = positive. Gold standard.","sensitivity":"85%","specificity":"94%"},
      {"name":"Anterior Drawer","description":"90° knee flex, anterior force. Less sensitive acutely.","sensitivity":"38%","specificity":"93%"},
      {"name":"Pivot Shift","description":"IR + valgus during 0→90° flex. Subluxation-reduction = positive.","sensitivity":"32%","specificity":"98%"},
      {"name":"Valgus Stress Test","description":"At 0° and 30° flex. Assesses MCL integrity.","sensitivity":"—","specificity":"—"}
    ],
    "outcome_measures": ["IKDC Score","KOOS","ACL-RSI (Return to Sport Index)","4-Hop Test Battery (LSI)","Y-Balance Test","Quadriceps Index (LSI)"]
  }'),
  (v_id, 'goals', '{
    "short_term": ["Patient will achieve full knee extension (0°) within 2 weeks of injury/surgery.","Patient will demonstrate ≤2/10 pain at rest and ≤4/10 with activity within 3 weeks.","Patient will achieve knee flexion to 90° within 2 weeks post-op.","Patient will ambulate without assistive device with normalized gait within 4 weeks post-op."],
    "long_term": ["Patient will achieve quadriceps LSI ≥90% within 9 months.","Patient will pass 4-hop test battery (LSI ≥90%) prior to RTS.","Patient will demonstrate symmetrical DVJ and single-leg squat mechanics without valgus collapse.","Patient will return to full sport participation at ≥12 months post-op."],
    "functional": ["Patient will perform single-leg squat to 60° without trunk deviation within 4 months.","Patient will perform cutting and deceleration drills at full speed without hesitation within 9 months.","Patient will demonstrate ACL-RSI score ≥65 for psychological RTS readiness."]
  }'),
  (v_id, 'treatments', '{
    "evidence_summary": "Criterion-based (not time-based) rehabilitation is essential for safe RTS. Strong evidence for prehabilitation, immediate full extension restoration, neuromuscular training, and hop testing for RTS. Returning before 9 months significantly increases re-injury risk (up to 7x).",
    "manual_therapy": ["Patellar mobilizations: prevent post-op scarring and extension loss (Day 1)","Grade III–IV knee flexion mobilization: restore full flex by 6–8 weeks","Soft tissue: surgical portal scar mobilization","Hamstring, calf, and IT band flexibility work"],
    "therapeutic_exercise": [
      {"name":"Terminal Knee Extension (TKE)","sets":"3","reps":"15","notes":"Priority #1 post-op. Restore full extension, VMO activation. Begin Day 1."},
      {"name":"Quad Sets / SLR","sets":"3","reps":"15","notes":"Isometric quad activation. Prevent atrophy Week 1–2."},
      {"name":"Heel Slides","sets":"3","reps":"15","notes":"Passive knee flexion. Progress to 90° by Week 2."},
      {"name":"Stationary Cycling","sets":"1","reps":"15–20 min","notes":"Begin when flex ≥90°. ROM + quad activation without graft strain."},
      {"name":"Leg Press (0–60° arc)","sets":"3","reps":"10–15","notes":"CKC squat pattern. 0–60° protects graft from excessive anterior force."},
      {"name":"Single-Leg Squat Progression","sets":"3","reps":"10","notes":"Begin unilateral at 3–4 months. Control frontal plane."},
      {"name":"Plyometric Progression","sets":"3","reps":"10–15","notes":"Begin after LSI ≥70%. Box drops → bilateral jumps → unilateral reactive."}
    ],
    "modalities": ["Cryotherapy 20 min post-exercise (first 6–8 weeks)","NMES quadriceps facilitation: high-intensity evidence for early post-op","Blood Flow Restriction (BFR) training: quad hypertrophy at low loads"],
    "education": ["9–12 month RTS timeline: explain graft ligamentization biology","Peak graft weakness at 6–10 weeks post-op (collagen remodeling)","Psychological readiness (ACL-RSI) is a primary RTS barrier","Prevention programs (FIFA 11+, PEP): reduce re-injury risk 50%"],
    "progressions": ["Phase I (0–2 wks): extension, effusion control, quad activation, ambulation","Phase II (2–6 wks): full ROM, progressive quad strengthening, CKC","Phase III (6–12 wks): advanced strengthening, proprioception, early sports prep","Phase IV (3–6 mos): running, sport-specific conditioning, plyometrics","Phase V (6–12 mos): advanced plyometrics, agility, criteria-based RTS"],
    "precautions": ["NEVER allow extension contracture — flexion loss is a devastating complication","Avoid OKC quad extension 40–0° (high ACL graft strain in early healing)","Do NOT RTS without passing hop test battery (LSI ≥90%)","Avoid heavy quad loading 6–10 weeks post-op (peak graft vulnerability)"]
  }')
  ON CONFLICT (pathology_id, tab) DO NOTHING;
END $$;
