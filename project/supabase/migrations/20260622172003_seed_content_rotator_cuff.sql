
-- Seed pathology_content for Rotator Cuff Tear
DO $$
DECLARE
  v_id uuid;
BEGIN
  SELECT id INTO v_id FROM pathologies WHERE slug = 'rotator-cuff-tear' LIMIT 1;

  INSERT INTO pathology_content (pathology_id, tab, content) VALUES
  (v_id, 'anatomy', '{
    "overview": "A rotator cuff tear involves partial or full-thickness disruption of one or more rotator cuff tendons. The supraspinatus is most commonly affected, typically in the \"critical zone\" of poor vascularity ~1 cm from its insertion.",
    "anatomy": ["Supraspinatus: supraspinous fossa → greater tubercle; primary abductor 0–15°","Infraspinatus: infraspinous fossa → greater tubercle; primary external rotator","Teres Minor: lateral scapular border → greater tubercle; assists ER","Subscapularis: subscapular fossa → lesser tubercle; primary internal rotator","Subacromial space: 9–10 mm normal; bursa reduces cuff–acromion friction","Scapulohumeral rhythm: 2:1 glenohumeral-to-scapulothoracic ratio"],
    "physiology": ["Rotator cuff compresses humeral head dynamically into glenoid fossa","Force couple: deltoid elevation + rotator cuff depression balances joint","Critical zone: hypovascular area of supraspinatus predisposes to degenerative tears"],
    "pathophysiology": ["Intrinsic degeneration: collagen disorganization, decreased vascularity (age-related)","Extrinsic impingement: Type II/III acromion reduces subacromial clearance","Partial tears may progress to full-thickness without intervention","Chronic tears: progressive muscle atrophy and fatty infiltration"],
    "etiology": ["Degenerative wear (most common, peak 55–65 yrs)","Acute trauma: FOOSH, forced abduction","Repetitive overhead activity: throwing, swimming, tennis","Acromial impingement: Type II/III morphology"],
    "risk_factors": ["Age > 50","Male sex","Dominant arm","Overhead occupation or sport","Smoking","Hypercholesterolemia","Diabetes mellitus"]
  }'),
  (v_id, 'examination', '{
    "observation": ["Supraspinatus atrophy: hollowing above spine of scapula","Infraspinatus atrophy: hollowing below spine of scapula (massive tear)","Scapular winging or dyskinesis during elevation","Antalgic guarding: arm held at side with shoulder protracted"],
    "arom_prom": ["Painful arc: 60–120° abduction → supraspinatus/impingement","Limited active vs. passive elevation suggests significant tear","GIRD: glenohumeral IR deficit > 20° is clinically significant"],
    "mmt": ["Empty/Full Can: supraspinatus strength (grade + pain)","Resisted ER at 0° abduction: infraspinatus isolation","Belly Press / Lift-Off: subscapularis isolation","Scapular stabilizers: serratus anterior, lower trapezius"],
    "goniometry": ["Shoulder Flexion: 0–180°","Shoulder Abduction: 0–180°","External Rotation (0° abd): 0–60°","External Rotation (90° abd): 0–90°","Internal Rotation (90° abd): 0–70°"],
    "palpation": ["Supraspinatus tendon: with arm in extension/IR at anterior-lateral acromion","Greater tubercle footprint: focal insertion tenderness","Bicipital groove: LHBT involvement","AC joint: distinguish from RTC pathology"],
    "special_tests": [
      {"name":"Neer Impingement","description":"Passive IR + forward flex. Positive = anterior-superior pain.","sensitivity":"72%","specificity":"60%"},
      {"name":"Hawkins-Kennedy","description":"90° forward flex + passive IR. Positive = pain.","sensitivity":"79%","specificity":"59%"},
      {"name":"Empty Can (Jobe)","description":"Resisted 90° scapular-plane abduction with IR. Weakness/pain = positive.","sensitivity":"69%","specificity":"66%"},
      {"name":"Drop Arm Test","description":"Cannot slowly lower arm from 90° = positive.","sensitivity":"35%","specificity":"88%"},
      {"name":"Belly Press (Napoleon)","description":"Elbow drops back when pressing abdomen = subscapularis tear.","sensitivity":"40%","specificity":"98%"}
    ],
    "outcome_measures": ["DASH / QuickDASH","ASES Score","Penn Shoulder Score","WOSI"]
  }'),
  (v_id, 'goals', '{
    "short_term": ["Patient will demonstrate 0/10 pain at rest within 2 weeks (NRS).","Patient will achieve active shoulder flexion to 120° without compensatory trunk lean within 3 weeks.","Patient will perform HEP with proper technique independently within 1 week.","Patient will demonstrate proper scapular positioning during functional tasks within 2 weeks."],
    "long_term": ["Patient will achieve full pain-free shoulder AROM (flex 170°, abd 170°, ER 80°) within 8–12 weeks.","Patient will demonstrate 4+/5 rotator cuff MMT bilaterally within 10 weeks.","Patient will return to prior level of function (sport/work) without pain within 12 weeks."],
    "functional": ["Patient will reach overhead cabinet (≥120° flex) with ≤2/10 pain within 6 weeks.","Patient will perform dressing/grooming independently within 3 weeks.","Patient will tolerate 30-minute sustained overhead work within 10 weeks."]
  }'),
  (v_id, 'treatments', '{
    "evidence_summary": "Conservative management (exercise + manual therapy) is effective for partial tears and older patients with full-thickness tears. High-level evidence supports eccentric and progressive rotator cuff strengthening. Surgical repair followed by structured PT indicated for acute full-thickness tears in active patients < 60.",
    "manual_therapy": ["Posterior capsule stretching: sleeper stretch, cross-body adduction mobilization","Grade III–IV inferior/posterior GH glides for ROM restoration","Thoracic spine mobilization/manipulation to improve shoulder mechanics","IASTM to supraspinatus and infraspinatus tendons","Soft tissue mobilization to periscapular musculature"],
    "therapeutic_exercise": [
      {"name":"Pendulum (Codman)","sets":"3","reps":"20 circles each direction","notes":"Gravity-assisted. Phase I pain control."},
      {"name":"Sidelying External Rotation","sets":"3","reps":"15","notes":"Light weight, pillow under arm. Infraspinatus emphasis."},
      {"name":"ER with Band (0° abd)","sets":"3","reps":"15","notes":"Slow eccentric return. Progress resistance weekly."},
      {"name":"Prone Y-T-W","sets":"3","reps":"10 each","notes":"Lower trap + serratus activation. No weight initially."},
      {"name":"Sleeper Stretch","sets":"3","reps":"30 sec","notes":"Posterior capsule. Discontinue if painful."},
      {"name":"Wall Slide (Scapular Upward Rotation)","sets":"3","reps":"10","notes":"Foam roller on wall. Serratus anterior facilitation."}
    ],
    "modalities": ["Cryotherapy 15–20 min post-exercise (acute pain + swelling)","Ultrasound 1 MHz continuous at 1.0–1.5 W/cm²","TENS/NMES for pain modulation and cuff facilitation","Dry needling to infraspinatus/upper trapezius trigger points"],
    "education": ["Activity modification: avoid repetitive overhead and behind-back motions","Posture: forward head / rounded shoulder correction","Sleep: avoid lying on affected shoulder; use pillow support","Progressive return-to-sport/work criteria and realistic timelines"],
    "progressions": ["Phase I (0–3 wks): pain control, passive ROM, scapular stabilization","Phase II (3–6 wks): AAROM, light isotonic cuff strengthening","Phase III (6–10 wks): dynamic strengthening, proprioception, sport-specific patterns","Phase IV (10–12+ wks): return to sport — full strength, full ROM, no pain"],
    "precautions": ["Do NOT aggressively force PROM if acute full-thickness tear (surgical consult first)","Avoid loading cuff in abducted + IR position (peak impingement zone)","Monitor for red flags: significant trauma, complete inability to raise arm",">3 corticosteroid injections associated with tendon weakening"]
  }')
  ON CONFLICT (pathology_id, tab) DO NOTHING;
END $$;
