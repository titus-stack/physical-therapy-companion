-- Seed file for 15 lower extremity musculoskeletal conditions
-- Direct inserts with proper JSON structure

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Degenerative joint disease of the hip.","anatomy":["Femoral head","Acetabular cartilage","Hip capsule"],"pathophysiology":["Cartilage loss","Osteophyte formation"],"etiology":["Primary OA","Hip dysplasia","Previous trauma"],"risk_factors":["Age >50","Female sex","Obesity"]}'::jsonb
FROM pathologies WHERE slug = 'hip-osteoarthritis'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Antalgic gait","Trendelenburg positive"],"arom_prom":["Hip flexion 80-100","Hip abduction 35"],"special_tests":["FABER","Trendelenburg","Thomas Test"]}'::jsonb
FROM pathologies WHERE slug = 'hip-osteoarthritis'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce pain 2 pts in 3 wks","Increase hip IR 10 deg in 4 wks"],"long_term":["Ambulation 30+ min","Maintain hip ROM"],"functional":["Walk community distances","Stairs independent"]}'::jsonb
FROM pathologies WHERE slug = 'hip-osteoarthritis'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Pain control, ROM preservation, functional maintenance with manual therapy and strengthening.","manual_therapy":["Hip mobilizations","Muscle energy","Soft tissue work"],"therapeutic_exercise":["Hip ER","Gluteus med","Hip bridge"],"modalities":["Heat","Cryo","TENS"],"education":["Weight mgmt","Activity mod","Footwear"],"precautions":["Avoid deep flexion >90","Stop sharp pain","Monitor labrum"]}'::jsonb
FROM pathologies WHERE slug = 'hip-osteoarthritis'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- FAI
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Structural hip abnormality with CAM or PINCER morphology.","anatomy":["Femoral head","Acetabular rim","Hip capsule"],"etiology":["Genetic","Previous trauma","Athletic demands"],"risk_factors":["Athletic participation","Age 20-40"]}'::jsonb
FROM pathologies WHERE slug = 'fai'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Antalgic gait","Reduced hip IR"],"arom_prom":["Hip IR 0-20 deg","FADIR pain"],"special_tests":["FADIR","FABER","Scour Test"]}'::jsonb
FROM pathologies WHERE slug = 'fai'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce groin pain 3 pts","Improve hip IR 5-10 deg","Walk 20 min"],"long_term":["Return to sport","Pain-free ROM","Prevent OA"]}'::jsonb
FROM pathologies WHERE slug = 'fai'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Symptom modification, ROM restoration, neuromuscular control. 6-8 week response.","manual_therapy":["Hip mobilizations","Flexor stretching","Soft tissue work"],"therapeutic_exercise":["Hip ER","Hip abduction","Hip bridge"],"precautions":["Avoid FADIR","Stop sharp pain","Avoid aggressive stretching"]}'::jsonb
FROM pathologies WHERE slug = 'fai'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- HIP LABRAL TEAR
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Tear of acetabular labrum from FAI, dysplasia, or trauma.","anatomy":["Acetabular labrum","Hip capsule","Articular cartilage"],"etiology":["FAI","Hip dysplasia","Traumatic injury","Repetitive sports"]}'::jsonb
FROM pathologies WHERE slug = 'hip-labral-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Antalgic gait","Reduced hip IR","Groin pain"],"arom_prom":["Hip IR 0-25 deg","FADIR restricted"],"special_tests":["FADIR","Log Roll Test","Thigh Thrust"]}'::jsonb
FROM pathologies WHERE slug = 'hip-labral-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce FADIR pain 2-3 pts","Improve hip IR 10 deg","Walk 15 min"],"long_term":["Return to sport-specific activity","Pain-free ROM","Prevent OA"]}'::jsonb
FROM pathologies WHERE slug = 'hip-labral-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Most anterior tears respond to PT over 6-12 weeks. Posterior tears may need surgery.","manual_therapy":["Hip mobilizations","ER stretching","Soft tissue work"],"therapeutic_exercise":["Clamshells","Hip bridge","Hip abduction","Hip marching"],"precautions":["Avoid FADIR","Avoid deep flexion","Stop sharp pain"]}'::jsonb
FROM pathologies WHERE slug = 'hip-labral-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- GTPS
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Gluteal tendon pathology at greater trochanter. Most common hip pain in middle-aged women.","anatomy":["Gluteus medius","Greater trochanter","Bursa","Hip adductors"],"risk_factors":["Female 5-6:1","Age 40-60","Obesity","Weak abductors"]}'::jsonb
FROM pathologies WHERE slug = 'gtps'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Antalgic gait","Trendelenburg positive"],"mmt":["Hip abductors 3-4/5"],"special_tests":["Single Leg Stance","Trendelenburg","FABER","Noble Compression"]}'::jsonb
FROM pathologies WHERE slug = 'gtps'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce pain 2-3 pts","Single leg stance 30 sec","Normalize Trendelenburg"],"long_term":["Ambulation 30+ min","Normal gait","Prevent recurrence"]}'::jsonb
FROM pathologies WHERE slug = 'gtps'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Load management, gluteal strengthening, activity modification 6-12 weeks.","manual_therapy":["Adductor mobilization","Soft tissue work","ER stretching"],"therapeutic_exercise":["Hip abduction","Hip abduction derotated","Standing hip abduction","Single leg standing"],"precautions":["Avoid hip adduction","Stop sharp pain","Avoid GT pressure"]}'::jsonb
FROM pathologies WHERE slug = 'gtps'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- PCL TEAR
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"PCL injury from dashboard trauma or hyperextension. Often with posterolateral corner injury.","anatomy":["PCL","Posterolateral corner","Posterior capsule","Hamstrings"],"etiology":["Dashboard injury","Hyperextension","Direct anterior blow"]}'::jsonb
FROM pathologies WHERE slug = 'pcl-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Effusion within 2-4 hrs","Knee in flexion","Difficulty walking"],"arom_prom":["Knee flexion 0-130 deg","Extension lag"],"special_tests":["Posterior Drawer","Quadriceps Active Test","Posterior Sag Sign"]}'::jsonb
FROM pathologies WHERE slug = 'pcl-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce pain and effusion","Achieve full knee extension","Quad strength 4+/5"],"long_term":["Functional activities","Strength symmetry >90%","Normal gait"]}'::jsonb
FROM pathologies WHERE slug = 'pcl-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Grade I-II managed conservatively. Focus on quad strengthening as PCL substitute.","manual_therapy":["Soft tissue mobilization","Patellofemoral work","Quad release"],"therapeutic_exercise":["Quad sets","SLR","Knee extension","Terminal knee extension"],"precautions":["Monitor posterolateral corner","Avoid hamstring tightening","Prevent posterior drawer"]}'::jsonb
FROM pathologies WHERE slug = 'pcl-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- MCL SPRAIN
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"MCL injury from valgus forces. Primary valgus restraint with excellent healing potential.","anatomy":["Superficial MCL","Deep MCL","Medial capsule","Medial meniscus"],"etiology":["Valgus stress","External rotation","Direct blow"]}'::jsonb
FROM pathologies WHERE slug = 'mcl-sprain'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Medial knee swelling","Antalgic gait"],"arom_prom":["Knee flexion 90-130 deg","Extension limited"],"special_tests":["Valgus Stress Test","McMurray Test","Joint Line Tenderness"]}'::jsonb
FROM pathologies WHERE slug = 'mcl-sprain'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce pain 2-3 pts","Restore valgus stability","Pain-free extension"],"long_term":["Functional activity","Medial stability symmetric","Return to sport 6-8 wks"]}'::jsonb
FROM pathologies WHERE slug = 'mcl-sprain'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Excellent prognosis. Grade I-II heal 3-6 weeks with conservative treatment.","manual_therapy":["Soft tissue mobilization","Patellofemoral work","Mobilizations"],"therapeutic_exercise":["Quad sets","SLR","Hip abduction","Single leg stance"],"precautions":["Monitor ACL","Avoid valgus stress","Limit bracing duration"]}'::jsonb
FROM pathologies WHERE slug = 'mcl-sprain'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- MENISCUS TEAR
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Tear of fibrocartilage meniscus. Peripheral tears heal; central tears do not.","anatomy":["Medial meniscus","Lateral meniscus","Meniscal horns","Coronary ligaments"],"etiology":["Twisting injury","Degenerative changes","Squatting with rotation"]}'::jsonb
FROM pathologies WHERE slug = 'meniscus-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Effusion within 2-4 hrs","Antalgic gait","Possible locking"],"arom_prom":["Knee flexion 80-130 deg","Mechanical block possible"],"special_tests":["McMurray Test","Joint Line Tenderness","Thessaly Test"]}'::jsonb
FROM pathologies WHERE slug = 'meniscus-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce pain","Restore ROM","Reduce effusion","Walk without mechanical symptoms"],"long_term":["Functional activity","Prevent OA","Return to sport if peripheral tear"]}'::jsonb
FROM pathologies WHERE slug = 'meniscus-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Peripheral tears favor repair over meniscectomy. Conservative care resolves 60-70%.","manual_therapy":["Soft tissue work","Joint mobilization","Release techniques"],"therapeutic_exercise":["Quad sets","SLR","Weight shifts"],"precautions":["Monitor mechanical locking","Avoid deep squats","Monitor ACL"]}'::jsonb
FROM pathologies WHERE slug = 'meniscus-tear'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- ITBS
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"IT band inflammation from repetitive friction against lateral femoral condyle. Most common lateral knee injury in runners.","anatomy":["IT band","Lateral femoral condyle","TFL","Gluteus maximus"],"etiology":["Distance running >20 mi/wk","Training volume increase","Hill running"]}'::jsonb
FROM pathologies WHERE slug = 'itbs'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Lateral knee pain during/after running","Downhill pain worse"],"arom_prom":["Knee flexion pain at 30 deg"],"special_tests":["Modified Ober Test","Noble Compression","Renne Test"]}'::jsonb
FROM pathologies WHERE slug = 'itbs'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce lateral pain during running","Increase running tolerance","Normalize hip abduction"],"long_term":["Return to pre-injury running","Symmetric hip strength","Normal gait mechanics"]}'::jsonb
FROM pathologies WHERE slug = 'itbs'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Activity modification, hip strengthening, stretching 4-8 weeks. Hip abductor strengthening is primary intervention.","manual_therapy":["IT band mobilization","Hip ER stretching","TFL release"],"therapeutic_exercise":["Hip abduction","Hip abduction derotated","Hip ER","Single leg stance"],"precautions":["Avoid IT band massage acutely","Stop if sharp pain","Monitor knee valgus"]}'::jsonb
FROM pathologies WHERE slug = 'itbs'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- PATELLAR TENDINOPATHY
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Chronic overuse injury with collagen disorganization. Most common at proximal insertion on patella.","anatomy":["Patellar tendon","Quadriceps","Patellofemoral joint","Tibial tuberosity"],"etiology":["Training volume increase","Frequent jumping","Running with inadequate recovery"]}'::jsonb
FROM pathologies WHERE slug = 'patellar-tendinopathy'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Pain with jumping/landing","Antalgic gait","Reduced hop distance"],"arom_prom":["Knee flexion usually normal","Knee extension usually normal"],"special_tests":["Single Leg Hop Test","Single Leg Squat","Eccentric Loading"]}'::jsonb
FROM pathologies WHERE slug = 'patellar-tendinopathy'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce pain 2-3 pts","Increase hop distance to 80%","Normalize hip abduction"],"long_term":["Return to pre-injury sport","Hop symmetry >90%","Independent strengthening"]}'::jsonb
FROM pathologies WHERE slug = 'patellar-tendinopathy'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Eccentric quad strengthening is cornerstone. 8-12 week recovery. Activity modification critical.","manual_therapy":["Soft tissue work","Patellofemoral mobilization","Quad release"],"therapeutic_exercise":["Eccentric single-leg squat","Double-leg squat eccentric","Hip abduction","Hip ER"],"precautions":["Stop if sharp pain","Avoid aggressive stretching","Monitor rupture risk"]}'::jsonb
FROM pathologies WHERE slug = 'patellar-tendinopathy'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- LATERAL ANKLE SPRAIN
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Injury to lateral ankle ligaments from inversion plantarflexion. Most common ankle injury 85% of sprains.","anatomy":["ATFL","CFL","PTFL","Peroneal tendons"],"etiology":["Inversion with plantarflexion","Uneven surface landing","Basketball movements"]}'::jsonb
FROM pathologies WHERE slug = 'lateral-ankle-sprain'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Lateral ankle swelling","Ecchymosis 24-48 hrs","Antalgic gait"],"arom_prom":["Plantarflexion 30-50 deg","Dorsiflexion limited","Inversion limited"],"special_tests":["Anterior Drawer","Inversion Stress","Single Leg Stance"]}'::jsonb
FROM pathologies WHERE slug = 'lateral-ankle-sprain'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce swelling by 1-2 cm","Restore dorsiflexion","Weight bearing tolerance","Reduce pain 2-3 pts"],"long_term":["Return to pre-injury activity","Single leg stance >30 sec","Prevent recurrence"]}'::jsonb
FROM pathologies WHERE slug = 'lateral-ankle-sprain'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Grade I: 2-4 wks; Grade II: 3-6 wks; Grade III: 4-8 wks. Early mobilization essential. Proprioceptive training critical.","manual_therapy":["Ankle mobilizations","Peroneal mobilization","Calf release"],"therapeutic_exercise":["Ankle alphabet","Peroneal strengthening","Single leg stance","Four-way resistance"],"precautions":["Avoid aggressive inversion stretch early","Monitor syndesmotic involvement","Consider imaging if severe"]}'::jsonb
FROM pathologies WHERE slug = 'lateral-ankle-sprain'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- ACHILLES TENDINOPATHY
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Chronic overuse with degeneration and neovascularization. Mid-portion 55-65% or insertional 35-45%.","anatomy":["Achilles tendon","Gastrocnemius","Soleus","Retrocalcaneal bursa"],"etiology":["Running volume increase","Hill running","Age 30-50"]}'::jsonb
FROM pathologies WHERE slug = 'achilles-tendinopathy'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Pain with walking running","Morning stiffness","Swelling at tendon"],"arom_prom":["Plantarflexion 40-50 deg usually normal","Dorsiflexion 10-15 deg limited"],"special_tests":["Single-Leg Calf Raise","Simmonds Test","Double Limb Calf Raise"]}'::jsonb
FROM pathologies WHERE slug = 'achilles-tendinopathy'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce pain 2-3 pts","Improve calf raise tolerance","Reduce morning stiffness"],"long_term":["Return to pre-injury running","Perform 15+ calf raises","Symmetric strength >4+/5"]}'::jsonb
FROM pathologies WHERE slug = 'achilles-tendinopathy'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Eccentric strengthening cornerstone. 12-16 weeks typical. Early loading superior to immobilization.","manual_therapy":["Calf mobilization","Soft tissue work","Ankle mobilization","Myofascial release"],"therapeutic_exercise":["Double-leg eccentric calf raise","Single-leg calf raise","Plantarflexion resistance","Dorsiflexion stretch"],"precautions":["Avoid aggressive dorsiflexion stretch early","Stop if sharp pain","Monitor rupture risk"]}'::jsonb
FROM pathologies WHERE slug = 'achilles-tendinopathy'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- PLANTAR FASCIITIS
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Chronic overuse with degeneration at calcaneal insertion. Most common cause of heel pain.","anatomy":["Plantar fascia","Calcaneal insertion","Intrinsic foot muscles","Plantarflexors"],"etiology":["Prolonged standing or walking","Running or high-impact activity","Age 40-60"]}'::jsonb
FROM pathologies WHERE slug = 'plantar-fasciitis'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Pain first steps morning","Antalgic gait","Pain worse after activity"],"arom_prom":["Dorsiflexion 10-20 deg limited","Plantarflexion normal"],"special_tests":["Windlass Test","Passive Dorsiflexion","Weight-Bearing Lunge"]}'::jsonb
FROM pathologies WHERE slug = 'plantar-fasciitis'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce morning pain 2-3 pts","Improve dorsiflexion by 5 deg","Walk 15-20 min"],"long_term":["Standing tolerance 30+ min","Pain-free morning steps","Independent HEP"]}'::jsonb
FROM pathologies WHERE slug = 'plantar-fasciitis'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"90% resolve with conservative care. Stretching and intrinsic foot strengthening. Night splinting accelerates healing.","manual_therapy":["Plantar fascia mobilization","Calf stretching","Myofascial release","Ankle mobilization"],"therapeutic_exercise":["Calf stretching","Windlass stretching","Intrinsic foot strengthening","Towel scrunches"],"precautions":["Avoid aggressive fascia stretch early","Stop if sharp heel pain","Avoid barefoot walking"]}'::jsonb
FROM pathologies WHERE slug = 'plantar-fasciitis'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- CHRONIC ANKLE INSTABILITY
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Recurrent inversion and giving way episodes. Affects 10-30% with prior sprain. Mechanical or functional or both.","anatomy":["ATFL often torn or stretched","CFL often stretched","Peroneal tendons","Ankle proprioceptors"],"etiology":["Prior lateral ankle sprain","Inadequate rehabilitation","Recurrent sprains"]}'::jsonb
FROM pathologies WHERE slug = 'chronic-ankle-instability'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Recurrent inversion episodes","Apprehension/fear of re-injury","Frequent tripping"],"arom_prom":["Inversion 30-35 deg"],"special_tests":["Anterior Drawer","Inversion Stress","Single-Leg Stance","Y Balance Test"]}'::jsonb
FROM pathologies WHERE slug = 'chronic-ankle-instability'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Single leg stance 20+ sec","Normalize Y Balance","Strengthen peroneals to 4+/5"],"long_term":["Return to sport without re-injury","Balance symmetry >90%","Prevent recurrence through training"]}'::jsonb
FROM pathologies WHERE slug = 'chronic-ankle-instability'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Proprioceptive training with peroneals strengthening 6-12 weeks. Neuromuscular training reduces re-injury risk 70%.","manual_therapy":["Ankle mobilizations","Peroneal mobilization","Stretching techniques"],"therapeutic_exercise":["Single-leg stance","Peroneal strengthening","Y Balance Test","Unstable surface balance"],"precautions":["Complete proprioceptive training before return","Monitor peroneal nerve","Proper ankle taping technique"]}'::jsonb
FROM pathologies WHERE slug = 'chronic-ankle-instability'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- MORTON NEUROMA
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Interdigital nerve enlargement usually 3rd interspace between 4th and 5th metatarsal heads. Female predominance 4:1.","anatomy":["Interdigital nerve","Transverse metatarsal ligament","Metatarsal heads","Plantar fascia"],"etiology":["Constrictive footwear","Metatarsal head pressure","Excessive pronation","Age 40-50"]}'::jsonb
FROM pathologies WHERE slug = 'morton-neuroma'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Sharp burning pain forefoot 3-4 web space","Pain radiates to 4th-5th digits","Antalgic gait"],"arom_prom":["Toe ROM usually normal"],"special_tests":["Mulder Test","Web Space Palpation","Forefoot Compression Test"]}'::jsonb
FROM pathologies WHERE slug = 'morton-neuroma'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce forefoot pain 2-3 pts","Improve footwear tolerance","Walk 20-30 min"],"long_term":["Return to normal footwear","Stand 60+ min without symptoms","Normal footwear activity"]}'::jsonb
FROM pathologies WHERE slug = 'morton-neuroma'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"60-70% respond to conservative management. Footwear modification is primary intervention.","manual_therapy":["Plantar fascia mobilization","Metatarsal mobilization","Foot muscle release","Ankle mobilization"],"therapeutic_exercise":["Short foot exercise","Toe flexion/extension","Towel scrunches","Metatarsal mobilization"],"precautions":["Avoid high heels tight shoes","Stop sharp burning pain","Monitor neurological symptoms"]}'::jsonb
FROM pathologies WHERE slug = 'morton-neuroma'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

-- HALLUX VALGUS
INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'anatomy', '{"overview":"Progressive first MTP deformity with medial bunion prominence and hallux valgus. Complex 3D deformity. Affects 23% >65 years.","anatomy":["First metatarsal","Hallux great toe","First MTP joint","Adductor hallucis","Abductor hallucis"],"etiology":["Genetic predisposition","Lax ligaments","Inflammatory arthropathy","Flat feet"]}'::jsonb
FROM pathologies WHERE slug = 'hallux-valgus'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'examination', '{"observation":["Medial bunion prominence","Hallux lateral deviation valgus position","Toe overlapping possible"],"arom_prom":["First MTP plantarflexion 40-50 deg limited in hallux limitus","Dorsiflexion 60-90 deg or limited"],"special_tests":["Weight-Bearing Assessment","Flexible vs Rigid Deformity","First Ray Mobility"]}'::jsonb
FROM pathologies WHERE slug = 'hallux-valgus'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'goals', '{"short_term":["Reduce bunion pain 2-3 pts","Improve footwear tolerance","Reduce inflammation and swelling"],"long_term":["Pain-free weight-bearing in supportive footwear","Improved MTP ROM and function","Prevent progression of deformity"]}'::jsonb
FROM pathologies WHERE slug = 'hallux-valgus'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;

INSERT INTO pathology_content (pathology_id, tab, content)
SELECT id, 'treatments', '{"evidence_summary":"Early stage responds to conservative management 60-70%. Cannot reverse deformity but slows progression and manages symptoms.","manual_therapy":["Adductor hallucis mobilization","Abductor hallucis stretching","First ray mobilization","Plantar fascia release if flat feet"],"therapeutic_exercise":["Abductor hallucis strengthening","Toe flexion and extension","Intrinsic foot strengthening","First ray mobilization"],"precautions":["Avoid high heels and tight shoes","Stop activities causing pain","Monitor for OA development","Proper night splint fit and duration"]}'::jsonb
FROM pathologies WHERE slug = 'hallux-valgus'
ON CONFLICT (pathology_id, tab) DO UPDATE SET content = EXCLUDED.content;
