import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator,
  ScrollView 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, borderRadius } from '../constants/theme';
import { addPersonalRecord } from '../utils/storage';
import { getWorkoutSuggestion } from '../api/ai';

export default function AddRecordScreen() {
  const [exercise, setExercise] = useState('');
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const navigation = useNavigation();

  const validateForm = () => {
    if (!exercise.trim()) return 'Exercise name is required';
    if (!weight || isNaN(Number(weight))) return 'Valid weight is required';
    if (!reps || isNaN(Number(reps))) return 'Valid reps is required';
    return null;
  };

  const handleSubmit = async () => {
    const error = validateForm();
    if (error) {
      Alert.alert('Validation Error', error);
      return;
    }

    setLoading(true);
    try {
      await addPersonalRecord({
        exercise: exercise.trim(),
        weight: Number(weight),
        reps: Number(reps),
        date,
      });
      
      const suggestion = await getWorkoutSuggestion(
        exercise.trim(), 
        Number(weight), 
        Number(reps)
      );
      setAiSuggestion(`Next workout: ${suggestion.sets} sets of ${suggestion.reps} reps at ${suggestion.weight}. ${suggestion.reasoning}`);
      
      setTimeout(() => {
        Alert.alert('Success', 'Record added!', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      }, 1500);
    } catch (error) {
      Alert.alert('Error', 'Failed to save record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Exercise Name</Text>
        <TextInput
          style={styles.input}
          value={exercise}
          onChangeText={setExercise}
          placeholder="e.g., Bench Press"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="words"
        />

        <View style={styles.row}>
          <View style={styles.flex}>
            <Text style={styles.label}>Weight (lbs)</Text>
            <TextInput
              style={styles.input}
              value={weight}
              onChangeText={setWeight}
              placeholder="185"
              placeholderTextColor={colors.textSecondary}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.flex}>
            <Text style={styles.label}>Reps</Text>
            <TextInput
              style={styles.input}
              value={reps}
              onChangeText={setReps}
              placeholder="5"
              placeholderTextColor={colors.textSecondary}
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text style={styles.label}>Date</Text>
        <TextInput
          style={styles.input}
          value={date}
          onChangeText={setDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={colors.textSecondary}
        />

        {aiSuggestion && (
          <View style={styles.aiContainer}>
            <Text style={styles.aiTitle}>AI Recommendation</Text>
            <Text style={styles.aiText}>{aiSuggestion}</Text>
          </View>
        )}

        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.submitText}>Save Record</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  label: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    color: colors.text,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  flex: {
    flex: 1,
  },
  aiContainer: {
    backgroundColor: `${colors.accent}10`,
    borderWidth: 1,
    borderColor: `${colors.accent}30`,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  aiTitle: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  aiText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  submitButton: {
    backgroundColor: colors.button,
    borderWidth: 1,
    borderColor: `${colors.accent}30`,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  submitText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});