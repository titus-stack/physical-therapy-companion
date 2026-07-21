
/*
  # Base schema for PT clinical reference app
  Creates: body_categories, pathologies, pathology_content,
           custom_exercises, patient_observations, clinical_notes
*/

-- Body categories (shoulder, knee, neurological, etc.)
CREATE TABLE IF NOT EXISTS body_categories (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  type        text NOT NULL CHECK (type IN ('musculoskeletal','systemic')),
  icon_name   text,
  display_order integer NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE body_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_body_categories" ON body_categories FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_body_categories" ON body_categories FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_body_categories" ON body_categories FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_body_categories" ON body_categories FOR DELETE TO authenticated USING (true);

-- Pathologies directory
CREATE TABLE IF NOT EXISTS pathologies (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  body_category_id uuid NOT NULL REFERENCES body_categories(id) ON DELETE CASCADE,
  name             text NOT NULL,
  slug             text NOT NULL,
  description      text,
  created_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE (body_category_id, slug)
);

ALTER TABLE pathologies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_pathologies" ON pathologies FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_pathologies" ON pathologies FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_pathologies" ON pathologies FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_pathologies" ON pathologies FOR DELETE TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_pathologies_body_category_id ON pathologies(body_category_id);

-- Pathology content (per tab: anatomy, examination, goals, treatments)
CREATE TABLE IF NOT EXISTS pathology_content (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pathology_id uuid NOT NULL REFERENCES pathologies(id) ON DELETE CASCADE,
  tab          text NOT NULL CHECK (tab IN ('anatomy','examination','goals','treatments')),
  content      jsonb NOT NULL DEFAULT '{}',
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (pathology_id, tab)
);

ALTER TABLE pathology_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_pathology_content" ON pathology_content FOR SELECT TO authenticated USING (true);
CREATE POLICY "insert_pathology_content" ON pathology_content FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "update_pathology_content" ON pathology_content FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_pathology_content" ON pathology_content FOR DELETE TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_pathology_content_pathology_id ON pathology_content(pathology_id);

-- Custom exercises (per user)
CREATE TABLE IF NOT EXISTS custom_exercises (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name           text NOT NULL,
  description    text,
  category       text,
  muscle_groups  text[],
  equipment      text,
  instructions   text,
  video_url      text,
  pathology_tags text[],
  created_at     timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE custom_exercises ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_own_custom_exercises" ON custom_exercises FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_custom_exercises" ON custom_exercises FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_custom_exercises" ON custom_exercises FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_custom_exercises" ON custom_exercises FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Patient observations (per user)
CREATE TABLE IF NOT EXISTS patient_observations (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pathology_id     uuid REFERENCES pathologies(id) ON DELETE SET NULL,
  patient_label    text,
  observation_text text NOT NULL,
  tags             text[],
  created_at       timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE patient_observations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_own_patient_observations" ON patient_observations FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_patient_observations" ON patient_observations FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_patient_observations" ON patient_observations FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_patient_observations" ON patient_observations FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Clinical notes (per user, per pathology)
CREATE TABLE IF NOT EXISTS clinical_notes (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pathology_id uuid NOT NULL REFERENCES pathologies(id) ON DELETE CASCADE,
  note_text    text NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE clinical_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_own_clinical_notes" ON clinical_notes FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_clinical_notes" ON clinical_notes FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_clinical_notes" ON clinical_notes FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_clinical_notes" ON clinical_notes FOR DELETE TO authenticated USING (auth.uid() = user_id);
