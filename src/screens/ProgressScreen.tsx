import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator, Alert, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { ProgressRecord, getProgress, addProgress, deleteProgress } from '../utils/storage';
import { ProgressCard } from '../components/ProgressCard';
import { Toast } from '../components/Toast';
import { analyzeWorkoutProgress } from '../api/ai';

export const ProgressScreen: React.FC = () => {
  const [records, setRecords] = useState<ProgressRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as const });
  
  const [formData, setFormData] = useState({
    exercise: '',
    weight: '',
    reps: '',
    sets: '',
    previousWeight: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, boolean>>({});

  const loadData = async () => {
    try {
      const data = await getProgress();
      setRecords(data);
    } catch (error) {
      setToast({ visible: true, message: 'Failed to load progress', type: 'error' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadData();
  }, []);

  const validateForm = () => {
    const errors: Record<string, boolean> = {};
    if (!formData.exercise.trim()) errors.exercise = true;
    if (!formData.weight || isNaN(Number(formData.weight))) errors.weight = true;
    if (!formData.reps || isNaN(Number(formData.reps))) errors.reps = true;
    if (!formData.sets || isNaN(Number(formData.sets))) errors.sets = true;
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const calculateOverload = (current: number, previous?: number) => {
    if (!previous || previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      setToast({ visible: true, message: 'Please fill all fields correctly', type: 'error' });
      return;
    }

    const weight = parseFloat(formData.weight);
    const previousWeight = formData.previousWeight ? parseFloat(formData.previousWeight) : undefined;
    const overloadPercentage = calculateOverload(weight, previousWeight);

    const newRecord: ProgressRecord = {
      id: Date.now().toString(),
      exercise: formData.exercise,
      weight,
      reps: parseInt(formData.reps),
      sets: parseInt(formData.sets),
      date: new Date().toISOString(),
      previousWeight,
      overloadPercentage,
    };

    try {
      await addProgress(newRecord);
      await loadData();
      setShowForm(false);
      setFormData({ exercise: '', weight: '', reps: '', sets: '', previousWeight: '' });
      setToast({ visible: true, message: 'Progress recorded!', type: 'success' });
      
      const analysis = await analyzeWorkoutProgress([...records, newRecord]);
      if (analysis.suggestion) {
        setTimeout(() => {
          setToast({ visible: true, message: analysis.suggestion, type: 'success' });
        }, 2500);
      }
    } catch (error) {
      setToast({ visible: true, message: 'Failed to save progress', type: 'error' });
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Record',
      'Are you sure you want to delete this record?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteProgress(id);
              await loadData();
              setToast({ visible: true, message: 'Record deleted', type: 'success' });
            } catch (error) {
              setToast({ visible: true, message: 'Failed to delete', type: 'error' });
            }
          }
        },
      ]
    );
  };

  if (loading) {
    return (
      <LinearGradient colors={[COLORS.background.start, COLORS.background.middle, COLORS.background.end]} style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.accent} style={{ marginTop: 100 }} />
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={[COLORS.background.start, COLORS.background.middle, COLORS.background.end]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Progress</Text>
          <Text style={styles.subtitle}>Track your PRs & overload</Text>
        </View>

        {!showForm ? (
          <>
            <ScrollView 
              style={styles.content}
              refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.accent} />}
            >
              {records.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="trophy-outline" size={64} color={COLORS.textLight} />
                  <Text style={styles.emptyTitle}>No records yet</Text>
                  <Text style={styles.emptySubtitle}>Start tracking your lifts</Text>
                  <TouchableOpacity style={styles.addButton} onPress={() => setShowForm(true)}>
                    <Text style={styles.addButtonText}>Add First Record</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                records.map((record, index) => (
                  <ProgressCard 
                    key={record.id} 
                    record={record} 
                    index={index}
                    onDelete={() => handleDelete(record.id)}
                  />
                ))
              )}
              <View style={{ height: 100 }} />
            </ScrollView>

            <TouchableOpacity 
              style={styles.fab}
              onPress={() => setShowForm(true)}
            >
              <LinearGradient
                colors={[COLORS.button.start, COLORS.button.end]}
                style={styles.fabGradient}
              >
                <Ionicons name="add" size={28} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </>
        ) : (
          <ScrollView style={styles.formContainer}>
            <View style={styles.formCard}>
              <Text style={styles.formTitle}>New PR</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Exercise Name</Text>
                <TextInput
                  style={[styles.input, formErrors.exercise && styles.inputError]}
                  placeholder="e.g., Bench Press"
                  value={formData.exercise}
                  onChangeText={(text) => setFormData({...formData, exercise: text})}
                  placeholderTextColor={COLORS.textLight}
                />
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: SPACING.md }]}>
                  <Text style={styles.label}>Weight (lbs)</Text>
                  <TextInput
                    style={[styles.input, formErrors.weight && styles.inputError]}
                    placeholder="185"
                    value={formData.weight}
                    onChangeText={(text) => setFormData({...formData, weight: text})}
                    keyboardType="decimal-pad"
                    placeholderTextColor={COLORS.textLight}
                  />
                </View>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>Previous (optional)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="180"
                    value={formData.previousWeight}
                    onChangeText={(text) => setFormData({...formData, previousWeight: text})}
                    keyboardType="decimal-pad"
                    placeholderTextColor={COLORS.textLight}
                  />
                </View>
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: SPACING.md }]}>
                  <Text style={styles.label}>Reps</Text>
                  <TextInput
                    style={[styles.input, formErrors.reps && styles.inputError]}
                    placeholder="5"
                    value={formData.reps}
                    onChangeText={(text) => setFormData({...formData, reps: text})}
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.textLight}
                  />
                </View>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>Sets</Text>
                  <TextInput
                    style={[styles.input, formErrors.sets && styles.inputError]}
                    placeholder="3"
                    value={formData.sets}
                    onChangeText={(text) => setFormData({...formData, sets: text})}
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.textLight}
                  />
                </View>
              </View>

              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <LinearGradient
                  colors={[COLORS.button.start, COLORS.button.end]}
                  style={styles.gradientButton}
                >
                  <Text style={styles.submitText}>Save Record</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowForm(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}

        <Toast 
          visible={toast.visible} 
          message={toast.message} 
          type={toast.type}
          onHide={() => setToast({ ...toast, visible: false })} 
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textLight,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: SPACING.md,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  addButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    right: SPACING.lg,
    bottom: SPACING.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  formCard: {
    backgroundColor: COLORS.card.bg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.card.border,
    marginTop: SPACING.md,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  inputGroup: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderWidth: 1,
    borderColor: COLORS.card.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
  },
  inputError: {
    borderColor: COLORS.error,
    borderWidth: 2,
  },
  row: {
    flexDirection: 'row',
  },
  submitButton: {
    marginTop: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  gradientButton: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  submitText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  cancelButton: {
    marginTop: SPACING.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  cancelText: {
    color: COLORS.textLight,
    fontWeight: '600',
  },
});