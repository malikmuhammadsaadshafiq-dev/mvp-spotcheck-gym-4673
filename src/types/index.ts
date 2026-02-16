export type EquipmentStatus = 'available' | 'occupied' | 'broken';

export type EquipmentType = 'cardio' | 'strength' | 'functional';

export type MuscleGroup = 'chest' | 'back' | 'legs' | 'arms' | 'shoulders' | 'full_body' | 'cardio';

export interface Equipment {
  id: string;
  name: string;
  type: EquipmentType;
  muscleGroup: MuscleGroup;
  status: EquipmentStatus;
  waitTimeMinutes: number;
  lastUpdated: string;
  reportedBy: string;
}

export interface PersonalRecord {
  id: string;
  exercise: string;
  weight: number;
  reps: number;
  date: string;
  calculatedOneRM: number;
}

export interface AIWorkoutSuggestion {
  exercise: string;
  sets: number;
  reps: string;
  weight: string;
  reasoning: string;
}