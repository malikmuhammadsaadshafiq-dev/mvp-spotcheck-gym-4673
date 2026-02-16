import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { Equipment, getEquipment, updateEquipment } from '../utils/storage';
import { EquipmentCard } from '../components/EquipmentCard';
import { Toast } from '../components/Toast';

export const EquipmentScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as const });

  const loadData = async () => {
    try {
      const data = await getEquipment();
      setEquipment(data);
    } catch (error) {
      setToast({ visible: true, message: 'Failed to load equipment', type: 'error' });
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

  const handleReportPress = (item: Equipment) => {
    Alert.alert(
      'Update Status',
      `Update status for ${item.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Available', 
          onPress: () => updateStatus(item.id, 'available') 
        },
        { 
          text: 'Occupied', 
          onPress: () => {
            Alert.prompt(
              'Wait Time',
              'Estimated wait in minutes:',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Submit',
                  onPress: (minutes) => {
                    if (minutes) {
                      updateStatus(item.id, 'occupied', parseInt(minutes));
                    }
                  }
                }
              ],
              'plain-text',
              '',
              'number-pad'
            );
          }
        },
        { 
          text: 'Maintenance', 
          onPress: () => updateStatus(item.id, 'maintenance') 
        },
      ]
    );
  };

  const updateStatus = async (id: string, status: Equipment['status'], waitTime?: number) => {
    try {
      const updated = equipment.map(item => 
        item.id === id 
          ? { ...item, status, waitTime, lastUpdated: new Date().toISOString() }
          : item
      );
      await updateEquipment(updated);
      setEquipment(updated);
      setToast({ visible: true, message: 'Status updated successfully', type: 'success' });
    } catch (error) {
      setToast({ visible: true, message: 'Failed to update status', type: 'error' });
    }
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
          <Text style={styles.title}>Equipment</Text>
          <Text style={styles.subtitle}>Tap to update status</Text>
        </View>

        <ScrollView 
          style={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.accent} />}
        >
          {equipment.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="barbell-outline" size={64} color={COLORS.textLight} />
              <Text style={styles.emptyTitle}>No equipment found</Text>
              <TouchableOpacity style={styles.addButton} onPress={loadData}>
                <Text style={styles.addButtonText}>Refresh</Text>
              </TouchableOpacity>
            </View>
          ) : (
            equipment.map((item, index) => (
              <TouchableOpacity key={item.id} onPress={() => handleReportPress(item)}>
                <EquipmentCard item={item} index={index} onPress={() => {}} />
              </TouchableOpacity>
            ))
          )}
          <View style={{ height: 100 }} />
        </ScrollView>

        <TouchableOpacity 
          style={styles.fab}
          onPress={() => navigation.navigate('Report')}
        >
          <LinearGradient
            colors={[COLORS.button.start, COLORS.button.end]}
            style={styles.fabGradient}
          >
            <Ionicons name="add" size={28} color="white" />
          </LinearGradient>
        </TouchableOpacity>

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
  addButton: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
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
});