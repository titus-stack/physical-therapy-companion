
-- Seed pathology_content for Knee Osteoarthritis
DO $$
DECLARE
  v_id uuid;
BEGIN
  SELECT id INTO v_id FROM pathologies WHERE slug = 'knee-osteoarthritis' LIMIT 1;

  INSERT INTO pathology_content (pathology_id, tab, content) VALUES
  (v_id, 'anatomy', '{
    "overview": "Knee OA is a progressive degenerative joint disease with cartilage breakdown, subchondral bone remodeling, osteophyte formation, and synovial inflammation. The medial tibiofemoral compartment is most commonly affected.",
    "anatomy": ["Tibiofemoral joint: medial + lateral compartments with fibrocartilage menisci","Articular cartilage: hyaline (2–4 mm), avascular and aneural","Menisci: medial (C-shape) and lateral (O-shape); distribute 50–70% of joint load","Subchondral bone: mechanical support beneath cartilage; becomes sclerotic in OA"],
    "physiology": ["Cartilage composition: 65–80% water, type II collagen, proteoglycans (aggrecan)","Chondrocytes maintain ECM under normal compressive load","Synovial fluid lubricates joint and provides chondrocyte nutrition"],
    "pathophysiology": ["MMPs degrade proteoglycans → cartilage softening and fibrillation","Subchondral sclerosis and cyst formation","Osteophyte formation at joint margins","IL-1 and TNF-α synovitis drives pain and further degradation","Joint space narrowing is the radiographic hallmark"],
    "etiology": ["Age-related degeneration","Previous joint injury (ACL, meniscus)","Obesity (each lb = 4 lbs joint load)","Varus/valgus malalignment","Repetitive occupational loading"],
    "risk_factors": ["Age > 50","Female sex","BMI > 30","Previous knee injury","Quadriceps weakness","Occupational kneeling/squatting"]
  }'),
  (v_id, 'examination', '{
    "observation": ["Antalgic gait, Trendelenburg, lateral trunk lean (valgus thrust)","Varus/valgus deformity at rest and weight-bearing","Diffuse swelling (effusion) vs. localized (bursa)","VMO and quadriceps atrophy"],
    "arom_prom": ["Flexion normal 135°; loss = functional limitation (stairs ~90°, squat ~120°)","Extension deficit (flexion contracture) = poor prognosis","Capsular pattern: greater loss of flexion than extension","End-feel: firm capsular or hard bony block (osteophytes)"],
    "mmt": ["Quadriceps: assess for extension lag at end range","Hip abductors: weakness contributes to dynamic valgus and OA progression","Hip extensors: gluteus maximus weakness alters tibiofemoral loading"],
    "goniometry": ["Knee Flexion: 0–135°","Knee Extension: 0° (full extension essential for normal gait)","Hip Flexion: 0–120°","Ankle Dorsiflexion (WB): 10–15° required for normal gait"],
    "palpation": ["Medial joint line > lateral tenderness in compartmental OA","Patellar facet tenderness: superior, inferior, medial, lateral","Popliteal fossa: Baker cyst with chronic OA","Effusion: bulge sign, ballottement"],
    "special_tests": [
      {"name":"Thessaly Test","description":"Single-leg stance 20° flex + internal/external rotation. Joint line pain = positive.","sensitivity":"89%","specificity":"97%"},
      {"name":"Patellar Grind","description":"Compress patella against trochlea. Pain/crepitus = positive.","sensitivity":"39%","specificity":"67%"},
      {"name":"Valgus/Varus Stress Test","description":"At 0° and 30° flex. Assess collateral integrity.","sensitivity":"—","specificity":"—"}
    ],
    "outcome_measures": ["KOOS","WOMAC","Oxford Knee Score","Timed Up and Go (TUG)","30-Second Sit-to-Stand"]
  }'),
  (v_id, 'goals', '{
    "short_term": ["Patient will demonstrate ≤3/10 pain with ADLs within 3 weeks (NRS).","Patient will achieve knee flexion to 110° within 4 weeks.","Patient will demonstrate 4/5 quadriceps strength on affected side within 3 weeks.","Patient will ambulate household distances without assistive device within 2 weeks."],
    "long_term": ["Patient will achieve full functional knee ROM (flex 130°, ext 0°) within 8 weeks.","Patient will demonstrate 4+/5 LE strength bilaterally within 10 weeks.","Patient will ascend/descend 12 stairs with bilateral handrail, ≤2/10 pain within 8 weeks.","Patient will walk ≥0.5 miles on level surface without rest within 10 weeks."],
    "functional": ["Patient will transfer sit-to-stand from standard chair without UE assist within 4 weeks.","Patient will tolerate 30-minute community ambulation within 10 weeks.","Patient will return to recreational activity (golf, gardening) within 12 weeks."]
  }'),
  (v_id, 'treatments', '{
    "evidence_summary": "Strong evidence (Grade A) for land-based and aquatic therapeutic exercise, manual therapy, and weight management. Quadriceps strengthening is the single most evidence-supported intervention for pain reduction and functional improvement. Bracing provides symptomatic relief for unicompartmental OA.",
    "manual_therapy": ["Grade III–IV tibiofemoral AP/PA glides for ROM restoration","Patellar mobilizations: superior, inferior, medial, lateral glides","Patellofemoral taping (McConnell) for pain control","Hip and lumbar mobilization to address kinetic chain deficits"],
    "therapeutic_exercise": [
      {"name":"Short Arc Quads (SAQ)","sets":"3","reps":"15","notes":"Towel roll under knee, extend 0–40°. Pain-free range only."},
      {"name":"Terminal Knee Extension (TKE)","sets":"3","reps":"15","notes":"Band behind knee. VMO emphasis. Corrects extension lag."},
      {"name":"Straight Leg Raise","sets":"3","reps":"15","notes":"Progress to ankle weights. Quad and hip flexor activation."},
      {"name":"Step-Ups (4–8 inch)","sets":"3","reps":"10 each","notes":"Control descent (eccentric). Increase step height progressively."},
      {"name":"Hip Abduction Sidelying","sets":"3","reps":"15","notes":"Reduces medial compartment loading during gait."},
      {"name":"Aquatic Walking","sets":"1","reps":"20–30 min","notes":"Waist-deep = 50% load reduction. Ideal for severe OA."}
    ],
    "modalities": ["Cryotherapy 15–20 min post-exercise","TENS/IFC for chronic OA pain modulation","Heat before exercise: increase tissue extensibility","NMES for quadriceps facilitation in atrophy"],
    "education": ["Weight management: each lb lost = 4 lb reduction in knee load","Activity modification: low-impact preferred (cycling, swimming, walking)","Lateral wedge insoles for medial compartment OA","Contralateral cane reduces joint load 40–50%","Exercise is the best medicine for OA management"],
    "progressions": ["Phase I (0–3 wks): pain control, quad activation, ROM restoration","Phase II (3–6 wks): progressive strengthening, proprioception, gait training","Phase III (6–10 wks): functional activities, stair training, community ambulation","Phase IV (10–12+ wks): return to recreational/sport activity"],
    "precautions": ["Avoid high-impact activity during acute flare","Monitor for DVT post-arthroplasty: calf pain, swelling, redness","High-dose quad loading in acute effusion increases pain","Avoid prolonged immobility"]
  }')
  ON CONFLICT (pathology_id, tab) DO NOTHING;
END $$;
