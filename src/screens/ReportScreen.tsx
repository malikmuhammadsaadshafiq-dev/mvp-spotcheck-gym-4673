import React, { useState, useEffect } from 'react';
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
import { useRoute, useNavigation } from '@react-navigation/native';
import { colors, spacing, borderRadius } from '../constants/theme';
import { updateEquipmentStatus, getEquipment } from '../utils/storage';
import { Equipment, EquipmentStatus } from '../types';
import { Ionicons } from '@expo/vector-icons';

export default function ReportScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { equipmentId } = route.params as { equipmentId?: string } || {};
  
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [status, setStatus] = useState<EquipmentStatus>('available');
  const [waitTime, setWaitTime] = useState('');
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    async function loadEquipment() {
      if (equipmentId) {
        const list = await getEquipment();
        const found = list.find(e => e.id === equipmentId);
        if (found) {
          setSelectedEquipment(found);
          setStatus(found.status);
          setWaitTime(found.waitTimeMinutes.toString());
        }
      }
      setFetching(false);
    }
    loadEquipment();
  }, [equipmentId]);

  const handleSubmit = async () => {
    if (!userName.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    
    if (status === 'occupied' && !waitTime.trim()) {
      Alert.alert('Error', 'Please estimate wait time for occupied equipment');
      return;
    }

    setLoading(true);
    try {
      const targetId = equipmentId || selectedEquipment?.id;
      if (!targetId) {
        Alert.alert('Error', 'No equipment selected');
        return;
      }
      
      await updateEquipmentStatus(
        targetId, 
        status, 
        parseInt(waitTime) || 0, 
        userName
      );
      
      Alert.alert('Success', 'Status updated successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Equipment</Text>
        <Text style={styles.equipmentName}>
          {selectedEquipment?.name || 'Select equipment from list'}
        </Text>

        <Text style={styles.label}>Status</Text>
        <View style={styles.statusContainer}>
          {(['available', 'occupied', 'broken'] as EquipmentStatus[]).map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                styles.statusButton,
                status === s && styles.statusButtonActive
              ]}
              onPress={() => setStatus(s)}
            >
              <Ionicons 
                name={
                  s === 'available' ? 'checkmark-circle' : 
                  s === 'occupied' ? 'time' : 'alert-circle'
                } 
                size={20} 
                color={status === s ? colors.accent : colors.textSecondary} 
              />
              <Text style={[
                styles.statusText,
                status === s && styles.statusTextActive
              ]}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {status === 'occupied' && (
          <>
            <Text style={styles.label}>Estimated Wait Time (minutes)</Text>
            <TextInput
              style={styles.input}
              value={waitTime}
              onChangeText={setWaitTime}
              placeholder="e.g., 15"
              placeholderTextColor={colors.textSecondary}
              keyboardType="numeric"
            />
          </>
        )}

        <Text style={styles.label}>Your Name</Text>
        <TextInput
          style={styles.input}
          value={userName}
          onChangeText={setUserName}
          placeholder="Enter your name"
          placeholderTextColor={colors.textSecondary}
        />

        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.submitText}>Submit Report</Text>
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
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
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
  equipmentName: {
    color: colors.accent,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: spacing.md,
  },
  statusContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  statusButton: {
    flex: 1,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
  },
  statusButtonActive: {
    borderColor: colors.accent,
    backgroundColor: `${colors.accent}20`,
  },
  statusText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  statusTextActive: {
    color: colors.accent,
    fontWeight: '600',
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