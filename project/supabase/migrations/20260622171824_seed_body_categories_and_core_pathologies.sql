
-- Seed body categories with deterministic IDs (referenced by the pathologies migration)
INSERT INTO body_categories (id, name, type, icon_name, display_order) VALUES
  ('bc001000-0000-0000-0000-000000000001', 'Shoulder',         'musculoskeletal', 'activity',     1),
  ('bc002000-0000-0000-0000-000000000002', 'Elbow',            'musculoskeletal', 'activity',     2),
  ('bc003000-0000-0000-0000-000000000003', 'Wrist & Hand',     'musculoskeletal', 'activity',     3),
  ('bc004000-0000-0000-0000-000000000004', 'Cervical Spine',   'musculoskeletal', 'activity',     4),
  ('bc005000-0000-0000-0000-000000000005', 'Thoracic Spine',   'musculoskeletal', 'activity',     5),
  ('bc006000-0000-0000-0000-000000000006', 'Lumbar Spine',     'musculoskeletal', 'activity',     6),
  ('bc007000-0000-0000-0000-000000000007', 'Hip',              'musculoskeletal', 'activity',     7),
  ('bc008000-0000-0000-0000-000000000008', 'Knee',             'musculoskeletal', 'activity',     8),
  ('bc009000-0000-0000-0000-000000000009', 'Ankle & Foot',     'musculoskeletal', 'activity',     9),
  ('bc010000-0000-0000-0000-000000000010', 'Cardiovascular',   'systemic',        'activity',    10),
  ('bc011000-0000-0000-0000-000000000011', 'Pulmonary',        'systemic',        'activity',    11),
  ('bc012000-0000-0000-0000-000000000012', 'Neurological',     'systemic',        'activity',    12),
  ('bc013000-0000-0000-0000-000000000013', 'Endocrine',        'systemic',        'activity',    13),
  ('bc014000-0000-0000-0000-000000000014', 'Oncology',         'systemic',        'activity',    14),
  ('bc015000-0000-0000-0000-000000000015', 'Integumentary',    'systemic',        'activity',    15)
ON CONFLICT (id) DO NOTHING;

-- Seed core pathologies (the ones with rich defaultContent)
INSERT INTO pathologies (body_category_id, name, slug, description) VALUES
  ('bc001000-0000-0000-0000-000000000001', 'Rotator Cuff Tear',         'rotator-cuff-tear',            'Partial or full-thickness tear of one or more rotator cuff tendons, most commonly the supraspinatus.'),
  ('bc001000-0000-0000-0000-000000000001', 'Adhesive Capsulitis',       'adhesive-capsulitis',          'Idiopathic progressive fibrotic contracture of the glenohumeral joint capsule (frozen shoulder).'),
  ('bc008000-0000-0000-0000-000000000008', 'Knee Osteoarthritis',       'knee-osteoarthritis',          'Progressive degenerative joint disease with cartilage breakdown, osteophyte formation, and synovial inflammation.'),
  ('bc008000-0000-0000-0000-000000000008', 'ACL Tear',                  'acl-tear',                     'Anterior cruciate ligament rupture, most commonly via non-contact deceleration-pivoting mechanism.'),
  ('bc008000-0000-0000-0000-000000000008', 'Patellofemoral Pain Syndrome', 'pfps',                      'Anterior knee pain from abnormal patellofemoral contact stress; most common knee complaint in active individuals.'),
  ('bc011000-0000-0000-0000-000000000011', 'COPD',                      'copd',                         'Preventable, treatable disease with persistent airflow limitation from chronic bronchitis and/or emphysema.'),
  ('bc012000-0000-0000-0000-000000000012', 'Stroke (CVA)',              'stroke-cva',                   'Sudden disruption of cerebral blood flow; ischemic (87%) or hemorrhagic (13%), most commonly MCA territory.')
ON CONFLICT (body_category_id, slug) DO NOTHING;
