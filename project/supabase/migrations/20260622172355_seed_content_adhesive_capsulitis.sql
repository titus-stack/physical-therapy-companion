
-- Seed pathology_content for Adhesive Capsulitis and PFPS
DO $$
DECLARE
  v_id uuid;
BEGIN
  -- Adhesive Capsulitis
  SELECT id INTO v_id FROM pathologies WHERE slug = 'adhesive-capsulitis' LIMIT 1;

  INSERT INTO pathology_content (pathology_id, tab, content) VALUES
  (v_id, 'anatomy', '{
    "overview": "Adhesive capsulitis (frozen shoulder) is idiopathic progressive fibrotic contracture of the GH joint capsule occurring in 3 phases: Freezing (painful), Frozen (stiff), Thawing (resolving). Resolution can take 12–42 months.",
    "anatomy": ["GH joint capsule: passive stability; IGHL = primary restraint most involved","Rotator interval: between supraspinatus and subscapularis; obliterated in frozen shoulder","Axillary recess: inferior fold; loss → restricted ER and abduction"],
    "pathophysiology": ["Fibroblast proliferation and Type III collagen deposition → capsular thickening","Phase 1 (2–9 months): synovitis, pain, early ROM loss","Phase 2 (4–12 months): fibroplasia + contracture; stiffness predominates","Phase 3 (5–24 months): spontaneous fibrous resorption, gradual ROM recovery","Associated with diabetes (bilateral in 40%), thyroid disease, cardiac disease"],
    "etiology": ["Primary (idiopathic)","Secondary: post-immobilization, post-surgery, post-fracture, diabetes"],
    "risk_factors": ["Age 40–60","Female sex","Diabetes (strongest association)","Thyroid disorders","Prolonged immobilization"]
  }'),
  (v_id, 'examination', '{
    "observation": ["Limited arm swing on affected side during gait","Shoulder held protracted and elevated (guarding)","Compensatory trunk lean during abduction"],
    "arom_prom": ["Capsular pattern: ER > ABD > IR (greatest loss of external rotation)","AROM ≈ PROM (restriction is fibrotic, not strength-based)","ER at 0°: often < 30° (normal: 60–90°)"],
    "mmt": ["Strength preserved but pain-limited in acute phase","Scapular stabilizers often inhibited from disuse"],
    "goniometry": ["ER at 0°: typically 10–40°","Abduction: typically 60–100°","Forward Flexion: typically 90–120°","IR (hand behind back): severely restricted"],
    "palpation": ["Anterior capsule/coracohumeral ligament tenderness","Rotator interval tenderness just lateral to coracoid","No focal bony tenderness (differentiates from RTC pathology)"],
    "special_tests": [
      {"name":"ER Deficit Test","description":"Compare bilateral ER at 0° abduction. >50% loss vs. contralateral = positive.","sensitivity":"—","specificity":"—"},
      {"name":"Apley Scratch Test","description":"Assess composite ROM. Inability to reach behind head or back.","sensitivity":"—","specificity":"—"}
    ],
    "outcome_measures": ["DASH","ASES","SPADI (Shoulder Pain and Disability Index)"]
  }'),
  (v_id, 'goals', '{
    "short_term": ["Patient will achieve ≤4/10 pain at rest within 3 weeks.","Patient will demonstrate ER > 30° at 0° abduction within 4 weeks.","Patient will perform self-stretching program independently within 1 week."],
    "long_term": ["Patient will achieve ER ≥ 60° at 0° abduction within 12 weeks.","Patient will achieve shoulder flexion ≥ 150° within 16 weeks.","Patient will perform all overhead ADLs without pain within 16 weeks."],
    "functional": ["Patient will reach overhead cabinet within 12 weeks.","Patient will achieve pain-free dressing/grooming within 8 weeks."]
  }'),
  (v_id, 'treatments', '{
    "evidence_summary": "Corticosteroid injections provide short-term pain relief (Phase 1). Stretching-based PT is the cornerstone. MUA and hydrodilatation are options for refractory Phase 2. Natural history generally favorable over 12–42 months.",
    "manual_therapy": ["Grade I–II oscillations (acute/painful phase) for pain modulation","Grade III–IV inferior GH glides: ER and abduction restoration","Grade III–IV posterior GH glides: IR restoration","Anterior GH mobilizations for flexion","High-grade end-range sustained stretching in frozen phase"],
    "therapeutic_exercise": [
      {"name":"Pendulum (Codman)","sets":"3","reps":"20 circles","notes":"Gravity-assisted distraction. Begin in freezing phase."},
      {"name":"ER Capsular Stretch (doorway)","sets":"3","reps":"30 sec","notes":"Elbow at side. Gentle sustained external rotation stretch."},
      {"name":"Sleeper Stretch","sets":"3","reps":"30 sec","notes":"IR stretch in sidelying. Progress to cross-body adduction."},
      {"name":"Shoulder Pulleys (AAROM)","sets":"3","reps":"15","notes":"Unaffected arm assists. Avoid shrug compensation."},
      {"name":"Towel IR Stretch","sets":"3","reps":"30 sec","notes":"Towel behind back; unaffected arm lifts affected into IR."}
    ],
    "modalities": ["Heat before stretching: increases capsular extensibility","Cryotherapy post-treatment: 15 min pain control","TENS: pain modulation in acute/freezing phase"],
    "education": ["Natural history: most resolve in 12–42 months","Phase-specific expectations: set realistic milestones","Diabetes management: tighter glycemic control = better outcomes","Consistent daily home stretching is essential for recovery"],
    "progressions": ["Phase 1 (Freezing): pain control, Grade I–II mobs, gentle AAROM","Phase 2 (Frozen): aggressive Grade III–IV mobs, sustained stretching","Phase 3 (Thawing): progressive strengthening, full ROM restoration"],
    "precautions": ["Avoid aggressive forced ROM in acute/freezing phase (worsens inflammation)","Monitor for labral or RTC injury if symptoms do not fit capsular pattern","Consider medical referral if unresponsive at 3–6 months"]
  }')
  ON CONFLICT (pathology_id, tab) DO NOTHING;
END $$;
