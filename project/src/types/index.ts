export type CategoryType =
  | 'musculoskeletal'
  | 'neuromuscular'
  | 'cardiovascular_pulmonary'
  | 'integumentary'
  | 'metabolic_endocrine'
  | 'gastrointestinal'
  | 'genitourinary'
  | 'lymphatic'
  | 'system_interactions';
export type TabKey = 'anatomy' | 'examination' | 'goals' | 'treatments';
export type RehabPhase = 'Acute' | 'Subacute' | 'Chronic' | 'Return to Sport' | 'Maintenance';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface BodyCategory {
  id: string;
  name: string;
  type: CategoryType;
  icon_name: string | null;
  display_order: number;
  created_at: string;
}

export interface Pathology {
  id: string;
  body_category_id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface PathologyContent {
  id: string;
  pathology_id: string;
  tab: TabKey;
  content: Record<string, unknown>;
  updated_at: string;
}

export interface CustomExercise {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  category: string | null;
  muscle_groups: string[] | null;
  equipment: string | null;
  instructions: string | null;
  video_url: string | null;
  pathology_tags: string[] | null;
  rehab_phase: RehabPhase | null;
  sets_reps: string | null;
  difficulty: Difficulty | null;
  created_at: string;
}

export interface PatientObservation {
  id: string;
  user_id: string;
  pathology_id: string | null;
  patient_label: string | null;
  observation_text: string;
  tags: string[] | null;
  created_at: string;
}

export interface ClinicalNote {
  id: string;
  user_id: string;
  pathology_id: string;
  note_text: string;
  created_at: string;
}
