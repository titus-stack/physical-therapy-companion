/*
# Add missing pathologies to the directory

1. New rows in `pathologies` table for conditions not yet represented.
2. Each row references the existing `body_category_id` for its region/system.
3. `description` is populated with a brief clinical summary.
4. `slug` is unique per row.
5. No `pathology_content` rows are inserted — the fallback template in the
   application will serve clinical text until content is authored.
*/

INSERT INTO pathologies (body_category_id, name, slug, description)
VALUES
  -- Shoulder
  ('bc001000-0000-0000-0000-000000000001', 'Subacromial Bursitis', 'subacromial-bursitis', 'Inflammation of the subacromial bursa causing pain with overhead activity and impingement signs.'),
  ('bc001000-0000-0000-0000-000000000001', 'SLAP Lesion', 'slap-lesion', 'Superior labrum anterior-to-posterior tear; common in overhead throwers and traumatic traction injuries.'),
  ('bc001000-0000-0000-0000-000000000001', 'Biceps Tendinopathy', 'biceps-tendinopathy', 'Degenerative or inflammatory condition of the long head of biceps tendon at the bicipital groove.'),
  -- Elbow
  ('bc002000-0000-0000-0000-000000000002', 'Ulnar Collateral Ligament Sprain', 'ucl-sprain', 'Medial elbow ligament disruption common in throwing athletes; may require surgical reconstruction.'),
  ('bc002000-0000-0000-0000-000000000002', 'Radial Tunnel Syndrome', 'radial-tunnel', 'Posterior interosseous nerve entrapment causing lateral forearm pain without motor deficit.'),
  -- Wrist & Hand
  ('bc003000-0000-0000-0000-000000000003', 'TFCC Tear', 'tfcc-tear', 'Triangular fibrocartilage complex injury causing ulnar-sided wrist pain and instability.'),
  ('bc003000-0000-0000-0000-000000000003', 'Scaphoid Fracture', 'scaphoid-fracture', 'Most common carpal fracture; high non-union risk due to retrograde blood supply.'),
  ('bc003000-0000-0000-0000-000000000003', 'Trigger Finger', 'trigger-finger', 'Stenosing tenosynovitis of the A1 pulley causing painful catching or locking of a digit.'),
  -- Cervical Spine
  ('bc004000-0000-0000-0000-000000000004', 'Cervical Spondylosis', 'cervical-spondylosis', 'Degenerative disc and facet joint changes causing neck pain, stiffness, and potential radiculopathy.'),
  ('bc004000-0000-0000-0000-000000000004', 'Whiplash-Associated Disorder', 'whiplash', 'Cervical soft tissue injury from acceleration-deceleration mechanism; graded by symptom severity.'),
  -- Thoracic Spine
  ('bc005000-0000-0000-0000-000000000005', 'Thoracic Hyperkyphosis', 'hyperkyphosis', 'Excessive thoracic curvature; may be postural or structural (Scheuermann).'),
  ('bc005000-0000-0000-0000-000000000005', 'Rib Dysfunction', 'rib-dysfunction', 'Hypomobility or subluxation of costovertebral or costotransverse joints causing localized thoracic pain.'),
  -- Lumbar Spine
  ('bc006000-0000-0000-0000-000000000006', 'Spondylolisthesis', 'spondylolisthesis', 'Anterior vertebral slip due to pars interarticularis defect or degenerative changes; may cause neurogenic claudication.'),
  ('bc006000-0000-0000-0000-000000000006', 'Sacroiliac Joint Dysfunction', 'si-joint-dysfunction', 'Pain arising from altered SIJ mechanics; common in pregnancy and post-traumatic populations.'),
  -- Hip
  ('bc007000-0000-0000-0000-000000000007', 'Femoroacetabular Impingement', 'fai', 'Cam and/or pincer morphology causing abnormal chondrolabral contact during hip flexion and rotation.'),
  ('bc007000-0000-0000-0000-000000000007', 'Labral Tear (Hip)', 'hip-labral-tear', 'Acetabular labral disruption causing deep groin pain, clicking, and mechanical symptoms.'),
  ('bc007000-0000-0000-0000-000000000007', 'Piriformis Syndrome', 'piriformis-syndrome', 'Sciatic nerve compression or irritation by the piriformis muscle causing buttock and posterior leg pain.'),
  -- Knee
  ('bc008000-0000-0000-0000-000000000008', 'PCL Tear', 'pcl-tear', 'Posterior cruciate ligament disruption; often from dashboard injury or fall onto flexed knee.'),
  ('bc008000-0000-0000-0000-000000000008', 'MCL Sprain', 'mcl-sprain', 'Medial collateral ligament injury from valgus force; graded I–III with varying recovery timelines.'),
  ('bc008000-0000-0000-0000-000000000008', 'Iliotibial Band Syndrome', 'itbs', 'Lateral knee pain from ITB friction over the lateral femoral condyle; common in runners.'),
  -- Ankle & Foot
  ('bc009000-0000-0000-0000-000000000009', 'Achilles Tendinopathy', 'achilles-tendinopathy', 'Mid-portion or insertional degeneration of the Achilles tendon; high recurrence without load management.'),
  ('bc009000-0000-0000-0000-000000000009', 'Chronic Ankle Instability', 'chronic-ankle-instability', 'Recurrent lateral ankle sprains due to mechanical or functional ligamentous deficit.'),
  ('bc009000-0000-0000-0000-000000000009', 'Morton Neuroma', 'morton-neuroma', 'Perineural fibrosis of the interdigital nerve, most commonly between 3rd and 4th metatarsals.'),
  ('bc009000-0000-0000-0000-000000000009', 'Hallux Valgus', 'hallux-valgus', 'Progressive lateral deviation of the great toe with medial eminence; may require surgical correction.'),
  -- Cardiovascular
  ('bc010000-0000-0000-0000-000000000010', 'Peripheral Arterial Disease', 'pad', 'Atherosclerotic narrowing of limb arteries causing claudication, reduced ABI, and impaired wound healing.'),
  ('bc010000-0000-0000-0000-000000000010', 'Post-Cardiac Surgery', 'post-cardiac-surgery', 'Status post CABG or valve replacement requiring structured cardiac rehabilitation for recovery.'),
  -- Pulmonary
  ('bc011000-0000-0000-0000-000000000011', 'Asthma', 'asthma', 'Reversible airway hyperresponsiveness causing episodic wheeze, cough, and dyspnea; exercise-induced variant common.'),
  ('bc011000-0000-0000-0000-000000000011', 'Interstitial Lung Disease', 'ild', 'Restrictive parenchymal disorder with reduced lung compliance; pulmonary rehab maintains functional capacity.'),
  -- Neurological
  ('bc012000-0000-0000-0000-000000000012', 'Spinal Cord Injury', 'spinal-cord-injury', 'Traumatic or non-traumatic cord lesion causing variable motor/sensory/autonomic deficits below the level of injury.'),
  ('bc012000-0000-0000-0000-000000000012', 'Traumatic Brain Injury', 'tbi', 'Acquired brain damage from external force causing cognitive, motor, and behavioral impairments requiring interdisciplinary rehab.'),
  ('bc012000-0000-0000-0000-000000000012', 'Guillain-Barre Syndrome', 'gbs', 'Acute inflammatory demyelinating polyneuropathy causing ascending weakness; intensive rehab during recovery phase.'),
  ('bc012000-0000-0000-0000-000000000012', 'Vestibular Hypofunction', 'vestibular-hypofunction', 'Unilateral or bilateral vestibular loss causing dizziness, imbalance, and visual instability; BPPV and habituation exercises are primary treatment.'),
  -- Endocrine
  ('bc013000-0000-0000-0000-000000000013', 'Osteoporosis', 'osteoporosis', 'Reduced bone mineral density increasing fracture risk; PT focuses on fall prevention, weight-bearing exercise, and posture.'),
  ('bc013000-0000-0000-0000-000000000013', 'Thyroid Disease', 'thyroid-disease', 'Hypo- or hyperthyroidism causing myopathy, fatigue, and altered metabolism affecting exercise tolerance.'),
  -- Oncology
  ('bc014000-0000-0000-0000-000000000014', 'Breast Cancer Rehabilitation', 'breast-cancer-rehab', 'Post-surgical and post-radiation management including lymphedema risk reduction, ROM restoration, and fatigue management.'),
  ('bc014000-0000-0000-0000-000000000014', 'Chemotherapy-Induced Peripheral Neuropathy', 'cipn', 'Sensory and motor nerve damage from neurotoxic chemotherapeutic agents causing gait imbalance and falls risk.'),
  -- Integumentary
  ('bc015000-0000-0000-0000-000000000015', 'Pressure Injury', 'pressure-injury', 'Localized skin and soft tissue damage from sustained pressure; staged I–IV with wound care and offloading strategies.'),
  ('bc015000-0000-0000-0000-000000000015', 'Diabetic Foot Ulcer', 'diabetic-foot-ulcer', 'Neuropathic and/or ischemic foot wound in diabetes; requires offloading, vascular assessment, and glycemic control.')
ON CONFLICT (body_category_id, slug) DO NOTHING;
