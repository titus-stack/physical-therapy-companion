
/*
  # Restructure body_categories to 9 physiological systems
*/

DELETE FROM pathologies;
DELETE FROM body_categories;

ALTER TABLE body_categories
  DROP CONSTRAINT IF EXISTS body_categories_type_check;

ALTER TABLE body_categories
  ADD CONSTRAINT body_categories_type_check
  CHECK (type IN (
    'musculoskeletal',
    'neuromuscular',
    'cardiovascular_pulmonary',
    'integumentary',
    'metabolic_endocrine',
    'gastrointestinal',
    'genitourinary',
    'lymphatic',
    'system_interactions'
  ));

INSERT INTO body_categories (id, name, type, icon_name, display_order) VALUES
  ('00000001-0000-0000-0000-000000000001', 'Musculoskeletal',          'musculoskeletal',          'bone',      1),
  ('00000002-0000-0000-0000-000000000002', 'Neuromuscular',             'neuromuscular',             'brain',     2),
  ('00000003-0000-0000-0000-000000000003', 'Cardiovascular/Pulmonary',  'cardiovascular_pulmonary',  'heart',     3),
  ('00000004-0000-0000-0000-000000000004', 'Integumentary',             'integumentary',             'flame',     4),
  ('00000005-0000-0000-0000-000000000005', 'Metabolic/Endocrine',       'metabolic_endocrine',       'dna',       5),
  ('00000006-0000-0000-0000-000000000006', 'Gastrointestinal',          'gastrointestinal',          'activity',  6),
  ('00000007-0000-0000-0000-000000000007', 'Genitourinary',             'genitourinary',             'activity',  7),
  ('00000008-0000-0000-0000-000000000008', 'Lymphatic',                 'lymphatic',                 'activity',  8),
  ('00000009-0000-0000-0000-000000000009', 'System Interactions',       'system_interactions',       'activity',  9);

INSERT INTO pathologies (body_category_id, name, slug, description) VALUES

  -- MUSCULOSKELETAL
  ('00000001-0000-0000-0000-000000000001', 'Rotator Cuff Tear',                 'rotator-cuff-tear',            'Partial or full-thickness tear of one or more rotator cuff tendons, most commonly the supraspinatus.'),
  ('00000001-0000-0000-0000-000000000001', 'Adhesive Capsulitis',               'adhesive-capsulitis',          'Idiopathic progressive fibrotic contracture of the glenohumeral joint capsule (frozen shoulder).'),
  ('00000001-0000-0000-0000-000000000001', 'Subacromial Bursitis',              'subacromial-bursitis',         'Inflammation of the subacromial bursa causing pain with overhead activity and impingement signs.'),
  ('00000001-0000-0000-0000-000000000001', 'SLAP Lesion',                       'slap-lesion',                  'Superior labrum anterior-to-posterior tear; common in overhead throwers and traumatic traction injuries.'),
  ('00000001-0000-0000-0000-000000000001', 'Biceps Tendinopathy',               'biceps-tendinopathy',          'Degenerative or inflammatory condition of the long head of biceps tendon at the bicipital groove.'),
  ('00000001-0000-0000-0000-000000000001', 'Lateral Epicondylalgia',            'lateral-epicondylalgia',       'Tendinopathy of the common extensor origin at the lateral epicondyle; "tennis elbow".'),
  ('00000001-0000-0000-0000-000000000001', 'Medial Epicondylalgia',             'medial-epicondylalgia',        'Tendinopathy of the common flexor-pronator origin at the medial epicondyle; "golfer elbow".'),
  ('00000001-0000-0000-0000-000000000001', 'Ulnar Collateral Ligament Sprain',  'ucl-sprain',                   'Medial elbow ligament disruption common in throwing athletes; may require surgical reconstruction.'),
  ('00000001-0000-0000-0000-000000000001', 'Radial Tunnel Syndrome',            'radial-tunnel',                'Posterior interosseous nerve entrapment causing lateral forearm pain without motor deficit.'),
  ('00000001-0000-0000-0000-000000000001', 'TFCC Tear',                         'tfcc-tear',                    'Triangular fibrocartilage complex injury causing ulnar-sided wrist pain and instability.'),
  ('00000001-0000-0000-0000-000000000001', 'Scaphoid Fracture',                 'scaphoid-fracture',            'Most common carpal fracture; high non-union risk due to retrograde blood supply.'),
  ('00000001-0000-0000-0000-000000000001', 'De Quervain Tenosynovitis',         'de-quervain',                  'Stenosing tenosynovitis of the 1st dorsal compartment (APL + EPB) causing radial-sided wrist pain.'),
  ('00000001-0000-0000-0000-000000000001', 'Trigger Finger',                    'trigger-finger',               'Stenosing tenosynovitis of the A1 pulley causing painful catching or locking of a digit.'),
  ('00000001-0000-0000-0000-000000000001', 'Carpal Tunnel Syndrome',            'carpal-tunnel',                'Median nerve compression at the wrist causing hand numbness, tingling, and thenar atrophy.'),
  ('00000001-0000-0000-0000-000000000001', 'Cervical Radiculopathy',            'cervical-radiculopathy',       'Nerve root compression or irritation at the cervical spine causing dermatomal pain, numbness, and weakness.'),
  ('00000001-0000-0000-0000-000000000001', 'Cervical Spondylosis',              'cervical-spondylosis',         'Degenerative disc and facet joint changes causing neck pain, stiffness, and potential radiculopathy.'),
  ('00000001-0000-0000-0000-000000000001', 'Whiplash-Associated Disorder',      'whiplash',                     'Cervical soft tissue injury from acceleration-deceleration mechanism; graded by symptom severity.'),
  ('00000001-0000-0000-0000-000000000001', 'Thoracic Hyperkyphosis',            'hyperkyphosis',                'Excessive thoracic curvature; may be postural or structural (Scheuermann).'),
  ('00000001-0000-0000-0000-000000000001', 'Rib Dysfunction',                   'rib-dysfunction',              'Hypomobility or subluxation of costovertebral or costotransverse joints causing localized thoracic pain.'),
  ('00000001-0000-0000-0000-000000000001', 'Lumbar Disc Herniation',            'lumbar-disc-herniation',       'Nuclear pulposus extrusion causing nerve root irritation, radicular pain, and potential motor deficit.'),
  ('00000001-0000-0000-0000-000000000001', 'Lumbar Spinal Stenosis',            'lumbar-stenosis',              'Narrowing of the spinal canal causing neurogenic claudication, bilateral LE symptoms, and positional relief.'),
  ('00000001-0000-0000-0000-000000000001', 'Non-Specific Low Back Pain',        'low-back-pain',                'Mechanical lumbar pain without identifiable specific pathology; most common musculoskeletal complaint worldwide.'),
  ('00000001-0000-0000-0000-000000000001', 'Spondylolisthesis',                 'spondylolisthesis',            'Anterior vertebral slip due to pars interarticularis defect or degenerative changes.'),
  ('00000001-0000-0000-0000-000000000001', 'Sacroiliac Joint Dysfunction',      'si-joint-dysfunction',         'Pain arising from altered SIJ mechanics; common in pregnancy and post-traumatic populations.'),
  ('00000001-0000-0000-0000-000000000001', 'Hip Osteoarthritis',                'hip-osteoarthritis',           'Degenerative joint disease of the hip causing groin pain, capsular restriction, and functional limitation.'),
  ('00000001-0000-0000-0000-000000000001', 'Femoroacetabular Impingement',      'fai',                          'Cam and/or pincer morphology causing abnormal chondrolabral contact during hip flexion and rotation.'),
  ('00000001-0000-0000-0000-000000000001', 'Labral Tear (Hip)',                 'hip-labral-tear',              'Acetabular labral disruption causing deep groin pain, clicking, and mechanical symptoms.'),
  ('00000001-0000-0000-0000-000000000001', 'Greater Trochanteric Pain Syndrome','gtps',                         'Tendinopathy of the gluteal tendons at the greater trochanter; formerly called trochanteric bursitis.'),
  ('00000001-0000-0000-0000-000000000001', 'Knee Osteoarthritis',               'knee-osteoarthritis',          'Progressive degenerative joint disease with cartilage breakdown, osteophyte formation, and synovial inflammation.'),
  ('00000001-0000-0000-0000-000000000001', 'ACL Tear',                          'acl-tear',                     'Anterior cruciate ligament rupture, most commonly via non-contact deceleration-pivoting mechanism.'),
  ('00000001-0000-0000-0000-000000000001', 'Patellofemoral Pain Syndrome',      'pfps',                         'Anterior knee pain from abnormal patellofemoral contact stress; most common knee complaint in active individuals.'),
  ('00000001-0000-0000-0000-000000000001', 'PCL Tear',                          'pcl-tear',                     'Posterior cruciate ligament disruption; often from dashboard injury or fall onto flexed knee.'),
  ('00000001-0000-0000-0000-000000000001', 'MCL Sprain',                        'mcl-sprain',                   'Medial collateral ligament injury from valgus force; graded I-III with varying recovery timelines.'),
  ('00000001-0000-0000-0000-000000000001', 'Meniscus Tear',                     'meniscus-tear',                'Fibrocartilage disruption of the medial or lateral meniscus causing joint line pain, swelling, and mechanical symptoms.'),
  ('00000001-0000-0000-0000-000000000001', 'Iliotibial Band Syndrome',          'itbs',                         'Lateral knee pain from ITB friction over the lateral femoral condyle; common in runners.'),
  ('00000001-0000-0000-0000-000000000001', 'Patellar Tendinopathy',             'patellar-tendinopathy',        'Insertional or mid-portion tendinopathy of the patellar tendon at the inferior pole; jumper knee.'),
  ('00000001-0000-0000-0000-000000000001', 'Lateral Ankle Sprain',              'lateral-ankle-sprain',         'ATFL and/or CFL ligament injury from inversion mechanism; most common sports injury.'),
  ('00000001-0000-0000-0000-000000000001', 'Achilles Tendinopathy',             'achilles-tendinopathy',        'Mid-portion or insertional degeneration of the Achilles tendon; high recurrence without load management.'),
  ('00000001-0000-0000-0000-000000000001', 'Plantar Fasciitis',                 'plantar-fasciitis',            'Degenerative plantar fascia pathology causing inferior heel pain, worst with first steps in the morning.'),
  ('00000001-0000-0000-0000-000000000001', 'Chronic Ankle Instability',         'chronic-ankle-instability',    'Recurrent lateral ankle sprains due to mechanical or functional ligamentous deficit.'),
  ('00000001-0000-0000-0000-000000000001', 'Morton Neuroma',                    'morton-neuroma',               'Perineural fibrosis of the interdigital nerve, most commonly between 3rd and 4th metatarsals.'),
  ('00000001-0000-0000-0000-000000000001', 'Hallux Valgus',                     'hallux-valgus',                'Progressive lateral deviation of the great toe with medial eminence; may require surgical correction.'),

  -- NEUROMUSCULAR
  ('00000002-0000-0000-0000-000000000002', 'Stroke (CVA)',                      'stroke-cva',                   'Sudden disruption of cerebral blood flow; ischemic (87%) or hemorrhagic (13%), most commonly MCA territory.'),
  ('00000002-0000-0000-0000-000000000002', 'Traumatic Brain Injury',            'tbi',                          'Acquired brain damage from external force causing cognitive, motor, and behavioral impairments.'),
  ('00000002-0000-0000-0000-000000000002', 'Spinal Cord Injury',                'spinal-cord-injury',           'Traumatic or non-traumatic cord lesion causing variable motor/sensory/autonomic deficits below the level of injury.'),
  ('00000002-0000-0000-0000-000000000002', 'Parkinson Disease',                 'parkinsons',                   'Progressive dopaminergic neurodegeneration causing bradykinesia, rigidity, tremor, and postural instability.'),
  ('00000002-0000-0000-0000-000000000002', 'Multiple Sclerosis',                'multiple-sclerosis',           'Demyelinating autoimmune disease causing relapsing-remitting or progressive neurological deficits.'),
  ('00000002-0000-0000-0000-000000000002', 'Guillain-Barre Syndrome',           'gbs',                          'Acute inflammatory demyelinating polyneuropathy causing ascending weakness; intensive rehab during recovery.'),
  ('00000002-0000-0000-0000-000000000002', 'Vestibular Hypofunction',           'vestibular-hypofunction',      'Unilateral or bilateral vestibular loss causing dizziness, imbalance, and visual instability.'),
  ('00000002-0000-0000-0000-000000000002', 'BPPV',                              'bppv',                         'Benign paroxysmal positional vertigo from canalith displacement; treated with Epley or Semont maneuver.'),
  ('00000002-0000-0000-0000-000000000002', 'Piriformis Syndrome',               'piriformis-syndrome',          'Sciatic nerve compression or irritation by the piriformis muscle causing buttock and posterior leg pain.'),
  ('00000002-0000-0000-0000-000000000002', 'Peripheral Neuropathy',             'peripheral-neuropathy',        'Sensory and/or motor nerve dysfunction from diabetes, toxins, or idiopathic causes; affects balance and gait.'),
  ('00000002-0000-0000-0000-000000000002', 'Cerebral Palsy',                    'cerebral-palsy',               'Non-progressive motor disorder from perinatal brain injury causing spasticity, coordination deficits, and functional limitations.'),
  ('00000002-0000-0000-0000-000000000002', 'Amyotrophic Lateral Sclerosis',     'als',                          'Progressive UMN + LMN degeneration causing muscle weakness, fasciculations, and respiratory failure.'),

  -- CARDIOVASCULAR / PULMONARY
  ('00000003-0000-0000-0000-000000000003', 'COPD',                              'copd',                         'Preventable, treatable disease with persistent airflow limitation from chronic bronchitis and/or emphysema.'),
  ('00000003-0000-0000-0000-000000000003', 'Asthma',                            'asthma',                       'Reversible airway hyperresponsiveness causing episodic wheeze, cough, and dyspnea; exercise-induced variant common.'),
  ('00000003-0000-0000-0000-000000000003', 'Interstitial Lung Disease',         'ild',                          'Restrictive parenchymal disorder with reduced lung compliance; pulmonary rehab maintains functional capacity.'),
  ('00000003-0000-0000-0000-000000000003', 'Heart Failure',                     'heart-failure',                'Reduced cardiac output causing dyspnea, fatigue, and fluid retention; cardiac rehab improves outcomes.'),
  ('00000003-0000-0000-0000-000000000003', 'Coronary Artery Disease',           'cad',                          'Atherosclerotic narrowing of coronary arteries; cardiac rehab post-MI or revascularization is evidence-based.'),
  ('00000003-0000-0000-0000-000000000003', 'Post-Cardiac Surgery',              'post-cardiac-surgery',         'Status post CABG or valve replacement requiring structured cardiac rehabilitation for recovery.'),
  ('00000003-0000-0000-0000-000000000003', 'Peripheral Arterial Disease',       'pad',                          'Atherosclerotic narrowing of limb arteries causing claudication, reduced ABI, and impaired wound healing.'),
  ('00000003-0000-0000-0000-000000000003', 'Post-COVID Syndrome',               'post-covid',                   'Persistent multi-system dysfunction beyond 12 weeks of COVID-19; fatigue, dyspnea, cognitive impairment.'),

  -- INTEGUMENTARY
  ('00000004-0000-0000-0000-000000000004', 'Pressure Injury',                   'pressure-injury',              'Localized skin and soft tissue damage from sustained pressure; staged I-IV with wound care and offloading.'),
  ('00000004-0000-0000-0000-000000000004', 'Diabetic Foot Ulcer',               'diabetic-foot-ulcer',          'Neuropathic and/or ischemic foot wound in diabetes; requires offloading, vascular assessment, and glycemic control.'),
  ('00000004-0000-0000-0000-000000000004', 'Burns Rehabilitation',              'burns-rehab',                  'Post-burn contracture prevention, scar management, and functional restoration through PT and OT.'),
  ('00000004-0000-0000-0000-000000000004', 'Wound Care and Tissue Healing',     'wound-care',                   'Management of acute and chronic wounds including debridement, dressings, and physical modalities to promote closure.'),

  -- METABOLIC / ENDOCRINE
  ('00000005-0000-0000-0000-000000000005', 'Osteoporosis',                      'osteoporosis',                 'Reduced bone mineral density increasing fracture risk; PT focuses on fall prevention, weight-bearing exercise, and posture.'),
  ('00000005-0000-0000-0000-000000000005', 'Type 2 Diabetes',                   'type2-diabetes',               'Insulin resistance causing hyperglycemia with musculoskeletal, neuropathic, and vascular complications relevant to PT.'),
  ('00000005-0000-0000-0000-000000000005', 'Obesity and Deconditioning',        'obesity-deconditioning',       'Excess adiposity with functional decline requiring graded aerobic, strengthening, and lifestyle intervention.'),
  ('00000005-0000-0000-0000-000000000005', 'Thyroid Disease',                   'thyroid-disease',              'Hypo- or hyperthyroidism causing myopathy, fatigue, and altered metabolism affecting exercise tolerance.'),
  ('00000005-0000-0000-0000-000000000005', 'Chemotherapy-Induced Neuropathy',   'cipn',                         'Sensory and motor nerve damage from neurotoxic chemotherapy causing gait imbalance and falls risk.'),

  -- GASTROINTESTINAL
  ('00000006-0000-0000-0000-000000000006', 'Pelvic Floor Dysfunction',          'pelvic-floor-dysfunction',     'Impaired coordination of pelvic floor musculature causing pain, incontinence, or prolapse requiring PT.'),
  ('00000006-0000-0000-0000-000000000006', 'Diastasis Recti',                   'diastasis-recti',              'Separation of the rectus abdominis linea alba during or after pregnancy; impacts core function and lumbopelvic stability.'),
  ('00000006-0000-0000-0000-000000000006', 'Irritable Bowel Syndrome',          'ibs',                          'Functional GI disorder with abdominal pain and altered bowel habits; PT addresses visceral mobilization and core tension.'),
  ('00000006-0000-0000-0000-000000000006', 'Post-Surgical Abdominal Rehab',     'post-abdominal-surgery',       'Post-operative rehabilitation after abdominal or colorectal surgery, addressing scar mobility, core reactivation, and functional return.'),

  -- GENITOURINARY
  ('00000007-0000-0000-0000-000000000007', 'Urinary Incontinence',              'urinary-incontinence',         'Involuntary urine leakage classified as stress, urge, or mixed; pelvic floor PT is first-line treatment.'),
  ('00000007-0000-0000-0000-000000000007', 'Pelvic Organ Prolapse',             'pelvic-organ-prolapse',        'Descent of bladder, uterus, or rectum into the vaginal canal; PT addresses pelvic floor strengthening and support.'),
  ('00000007-0000-0000-0000-000000000007', 'Chronic Pelvic Pain',               'chronic-pelvic-pain',          'Persistent pelvic pain >6 months; PT addresses musculoskeletal contributions including myofascial and neural components.'),
  ('00000007-0000-0000-0000-000000000007', 'Prostatectomy Rehabilitation',      'post-prostatectomy',           'Post-surgical pelvic floor rehabilitation after radical prostatectomy to address urinary incontinence and erectile function.'),
  ('00000007-0000-0000-0000-000000000007', 'Prenatal and Postpartum Care',      'perinatal-rehab',              'PT management of musculoskeletal changes, pelvic floor health, and diastasis recti across pregnancy and postpartum periods.'),

  -- LYMPHATIC
  ('00000008-0000-0000-0000-000000000008', 'Lymphedema',                        'lymphedema',                   'Protein-rich fluid accumulation from lymphatic obstruction; managed with CDT (MLD, compression, exercise).'),
  ('00000008-0000-0000-0000-000000000008', 'Breast Cancer Rehabilitation',      'breast-cancer-rehab',          'Post-surgical and post-radiation management including lymphedema risk reduction, ROM restoration, and fatigue management.'),
  ('00000008-0000-0000-0000-000000000008', 'Lipedema',                          'lipedema',                     'Chronic adipose tissue disorder causing painful symmetric limb enlargement; managed with CDT, exercise, and compression.'),
  ('00000008-0000-0000-0000-000000000008', 'Post-Oncology Rehabilitation',      'post-oncology-rehab',          'Rehabilitation addressing fatigue, deconditioning, neuropathy, and functional loss following cancer treatment.'),

  -- SYSTEM INTERACTIONS
  ('00000009-0000-0000-0000-000000000009', 'Fibromyalgia',                      'fibromyalgia',                 'Centralized pain sensitization syndrome causing widespread musculoskeletal pain, fatigue, and cognitive impairment.'),
  ('00000009-0000-0000-0000-000000000009', 'Chronic Fatigue Syndrome',          'cfs',                          'Myalgic encephalomyelitis/CFS causing post-exertional malaise, cognitive dysfunction, and sleep disturbance.'),
  ('00000009-0000-0000-0000-000000000009', 'Complex Regional Pain Syndrome',    'crps',                         'Neuropathic pain condition with autonomic, inflammatory, and motor changes disproportionate to the inciting injury.'),
  ('00000009-0000-0000-0000-000000000009', 'Rheumatoid Arthritis',              'rheumatoid-arthritis',         'Systemic autoimmune synovitis causing joint destruction, deformity, and systemic organ involvement.'),
  ('00000009-0000-0000-0000-000000000009', 'Systemic Lupus Erythematosus',      'sle',                          'Multisystem autoimmune disease causing musculoskeletal, renal, cutaneous, and neurological manifestations.'),
  ('00000009-0000-0000-0000-000000000009', 'Hypermobility Spectrum Disorder',   'hypermobility',                'Generalized joint hypermobility with pain and instability; PT addresses proprioception, stabilization, and activity modification.')

ON CONFLICT (body_category_id, slug) DO NOTHING;
