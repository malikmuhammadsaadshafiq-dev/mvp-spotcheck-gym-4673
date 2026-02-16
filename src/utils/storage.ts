import AsyncStorage from '@react-native-async-storage/async-storage';

const EQUIPMENT_KEY = '@spotcheck_equipment';
const PROGRESS_KEY = '@spotcheck_progress';

export interface Equipment {
  id: string;
  name: string;
  type: 'cardio' | 'strength' | 'free_weights' | 'machines';
  muscleGroup: 'chest' | 'back' | 'legs' | 'arms' | 'shoulders' | 'full_body' | 'cardio';
  status: 'available' | 'occupied' | 'maintenance';
  waitTime?: number;
  lastUpdated: string;
  reportedBy?: string;
}

export interface ProgressRecord {
  id: string;
  exercise: string;
  weight: number;
  reps: number;
  sets: number;
  date: string;
  previousWeight?: number;
  overloadPercentage?: number;
}

export const initializeData = async () => {
  const existing = await AsyncStorage.getItem(EQUIPMENT_KEY);
  if (!existing) {
    const demoEquipment: Equipment[] = [
      { id: '1', name: 'Treadmill A', type: 'cardio', muscleGroup: 'cardio', status: 'available', lastUpdated: new Date().toISOString() },
      { id: '2', name: 'Bench Press Station', type: 'strength', muscleGroup: 'chest', status: 'occupied', waitTime: 5, lastUpdated: new Date().toISOString() },
      { id: '3', name: 'Squat Rack', type: 'strength', muscleGroup: 'legs', status: 'available', lastUpdated: new Date().toISOString() },
      { id: '4', name: 'Cable Crossover', type: 'machines', muscleGroup: 'chest', status: 'maintenance', lastUpdated: new Date().toISOString() },
      { id: '5', name: 'Dumbbell Set (5-50lbs)', type: 'free_weights', muscleGroup: 'arms', status: 'available', lastUpdated: new Date().toISOString() },
      { id: '6', name: 'Leg Press Machine', type: 'machines', muscleGroup: 'legs', status: 'occupied', waitTime: 10, lastUpdated: new Date().toISOString() },
      { id: '7', name: 'Lat Pulldown', type: 'machines', muscleGroup: 'back', status: 'available', lastUpdated: new Date().toISOString() },
      { id: '8', name: 'Smith Machine', type: 'strength', muscleGroup: 'full_body', status: 'available', lastUpdated: new Date().toISOString() },
      { id: '9', name: 'Elliptical Trainer', type: 'cardio', muscleGroup: 'cardio', status: 'occupied', waitTime: 3, lastUpdated: new Date().toISOString() },
      { id: '10', name: 'Preacher Curl Bench', type: 'strength', muscleGroup: 'arms', status: 'available', lastUpdated: new Date().toISOString() },
      { id: '11', name: 'Incline Treadmill', type: 'cardio', muscleGroup: 'cardio', status: 'available', lastUpdated: new Date().toISOString() },
      { id: '12', name: 'Shoulder Press Machine', type: 'machines', muscleGroup: 'shoulders', status: 'maintenance', lastUpdated: new Date().toISOString() },
    ];
    await AsyncStorage.setItem(EQUIPMENT_KEY, JSON.stringify(demoEquipment));
  }

  const existingProgress = await AsyncStorage.getItem(PROGRESS_KEY);
  if (!existingProgress) {
    const demoProgress: ProgressRecord[] = [
      { id: '1', exercise: 'Bench Press', weight: 185, reps: 5, sets: 3, date: new Date().toISOString(), previousWeight: 180, overloadPercentage: 2.78 },
      { id: '2', exercise: 'Back Squat', weight: 225, reps: 8, sets: 4, date: new Date(Date.now() - 86400000).toISOString(), previousWeight: 220, overloadPercentage: 2.27 },
      { id: '3', exercise: 'Deadlift', weight: 315, reps: 3, sets: 5, date: new Date(Date.now() - 172800000).toISOString(), previousWeight: 300, overloadPercentage: 5.0 },
      { id: '4', exercise: 'Overhead Press', weight: 135, reps: 6, sets: 3, date: new Date(Date.now() - 259200000).toISOString(), previousWeight: 130, overloadPercentage: 3.85 },
    ];
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(demoProgress));
  }
};

export const getEquipment = async (): Promise<Equipment[]> => {
  const data = await AsyncStorage.getItem(EQUIPMENT_KEY);
  return data ? JSON.parse(data) : [];
};

export const updateEquipment = async (equipment: Equipment[]) => {
  await AsyncStorage.setItem(EQUIPMENT_KEY, JSON.stringify(equipment));
};

export const getProgress = async (): Promise<ProgressRecord[]> => {
  const data = await AsyncStorage.getItem(PROGRESS_KEY);
  return data ? JSON.parse(data) : [];
};

export const addProgress = async (record: ProgressRecord) => {
  const existing = await getProgress();
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify([record, ...existing]));
};

export const deleteProgress = async (id: string) => {
  const existing = await getProgress();
  await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(existing.filter(r => r.id !== id)));
};