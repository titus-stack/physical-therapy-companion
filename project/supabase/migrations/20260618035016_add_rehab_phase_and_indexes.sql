/*
# Add rehab_phase to custom_exercises

1. Modified Tables
  - `custom_exercises`: adds `rehab_phase` text column for filtering by rehabilitation phase
    (e.g., 'Acute', 'Subacute', 'Chronic', 'Return to Sport', 'Maintenance')
  - `custom_exercises`: adds `sets_reps` text column for quick sets/reps notation
  - `custom_exercises`: adds `difficulty` text column (Beginner/Intermediate/Advanced)

2. No RLS changes — existing policies cover new columns automatically.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'custom_exercises' AND column_name = 'rehab_phase'
  ) THEN
    ALTER TABLE custom_exercises ADD COLUMN rehab_phase text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'custom_exercises' AND column_name = 'sets_reps'
  ) THEN
    ALTER TABLE custom_exercises ADD COLUMN sets_reps text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'custom_exercises' AND column_name = 'difficulty'
  ) THEN
    ALTER TABLE custom_exercises ADD COLUMN difficulty text;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_custom_exercises_user_id ON custom_exercises(user_id);
CREATE INDEX IF NOT EXISTS idx_custom_exercises_rehab_phase ON custom_exercises(rehab_phase);
CREATE INDEX IF NOT EXISTS idx_custom_exercises_category ON custom_exercises(category);
CREATE INDEX IF NOT EXISTS idx_clinical_notes_pathology_id ON clinical_notes(pathology_id);
CREATE INDEX IF NOT EXISTS idx_patient_observations_pathology_id ON patient_observations(pathology_id);
