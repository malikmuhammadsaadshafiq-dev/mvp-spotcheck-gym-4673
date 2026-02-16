import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { Equipment, getEquipment } from '../utils/storage';
import { EquipmentCard } from '../components/EquipmentCard';
import { Toast } from '../components/Toast';

const FILTERS = [
  { key: 'all', label: 'All Equipment' },
  { key: 'available', label: 'Available Now' },
  { key: 'chest', label: 'Chest' },
  { key: 'back', label: 'Back' },
  { key: 'legs', label: 'Legs' },
  { key: 'arms', label: 'Arms' },
  { key: 'cardio', label: 'Cardio' },
];

export const HomeScreen: React.FC = () => {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [filteredEquipment, setFilteredEquipment] = useState<Equipment[]>([]);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as const });

  const loadData = async () => {
    try {
      const data = await getEquipment();
      setEquipment(data);
      filterData(data, selectedFilter);
    } catch (error) {
      setToast({ visible: true, message: 'Failed to load equipment', type: 'error' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const filterData = (data: Equipment[], filter: string) => {
    if (filter === 'all') {
      setFilteredEquipment(data);
    } else if (filter === 'available') {
      setFilteredEquipment(data.filter(item => item.status === 'available'));
    } else {
      setFilteredEquipment(data.filter(item => item.muscleGroup === filter));
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterData(equipment, selectedFilter);
  }, [selectedFilter]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadData();
  }, []);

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
          <Text style={styles.title}>Floor Map</Text>
          <Text style={styles.subtitle}>Live equipment availability</Text>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          {FILTERS.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterChip,
                selectedFilter === filter.key && styles.filterChipActive
              ]}
              onPress={() => setSelectedFilter(filter.key)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter.key && styles.filterTextActive
              ]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView 
          style={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.accent} />}
        >
          {filteredEquipment.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="map-outline" size={64} color={COLORS.textLight} />
              <Text style={styles.emptyTitle}>No equipment found</Text>
              <Text style={styles.emptySubtitle}>Try adjusting your filters</Text>
            </View>
          ) : (
            filteredEquipment.map((item, index) => (
              <EquipmentCard 
                key={item.id} 
                item={item} 
                index={index}
                onPress={() => setToast({ visible: true, message: `${item.name} selected`, type: 'success' })}
              />
            ))
          )}
          <View style={{ height: 100 }} />
        </ScrollView>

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
  filterScroll: {
    maxHeight: 60,
    marginBottom: SPACING.md,
  },
  filterContainer: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  filterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderWidth: 1,
    borderColor: COLORS.card.border,
    marginRight: SPACING.sm,
  },
  filterChipActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  filterTextActive: {
    color: 'white',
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
  },
});