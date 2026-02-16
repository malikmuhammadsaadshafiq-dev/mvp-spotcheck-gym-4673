import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { ProgressRecord } from '../utils/storage';

interface Props {
  record: ProgressRecord;
  index: number;
  onDelete: () => void;
}

export const ProgressCard: React.FC<Props> = ({ record, index, onDelete }) => {
  const isPR = record.overloadPercentage && record.overloadPercentage > 0;

  return (
    <Animated.View entering={FadeInRight.delay(index * 100).duration(400)} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <Text style={styles.exercise}>{record.exercise}</Text>
          <Text style={styles.date}>{new Date(record.date).toLocaleDateString()}</Text>
        </View>
        {isPR && (
          <View style={styles.prBadge}>
            <Text style={styles.prText}>+{record.overloadPercentage?.toFixed(1)}%</Text>
          </View>
        )}
      </View>
      
      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{record.weight}</Text>
          <Text style={styles.statLabel}>lbs</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{record.reps}</Text>
          <Text style={styles.statLabel}>reps</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{record.sets}</Text>
          <Text style={styles.statLabel}>sets</Text>
        </View>
      </View>

      {record.previousWeight && (
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
          <Text style={styles.progressText}>Previous: {record.previousWeight}lbs</Text>
        </View>
      )}

      <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
        <Ionicons name="trash-outline" size={20} color={COLORS.error} />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card.bg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.card.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  titleSection: {
    flex: 1,
  },
  exercise: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  prBadge: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  prText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: 'rgba(245, 158, 11, 0.05)',
    borderRadius: BORDER_RADIUS.md,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.accent,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 2,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e5e7eb',
    borderRadius: 2,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '60%',
    backgroundColor: COLORS.accent,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 4,
  },
  deleteButton: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    padding: SPACING.sm,
  },
});