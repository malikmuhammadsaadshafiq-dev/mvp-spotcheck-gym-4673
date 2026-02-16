import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { COLORS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { Equipment } from '../utils/storage';

interface Props {
  item: Equipment;
  index: number;
  onPress: () => void;
}

export const EquipmentCard: React.FC<Props> = ({ item, index, onPress }) => {
  const getStatusColor = () => {
    switch (item.status) {
      case 'available': return COLORS.success;
      case 'occupied': return COLORS.warning;
      case 'maintenance': return COLORS.error;
      default: return COLORS.textLight;
    }
  };

  const getStatusIcon = () => {
    switch (item.status) {
      case 'available': return 'checkmark-circle';
      case 'occupied': return 'time';
      case 'maintenance': return 'warning';
      default: return 'help-circle';
    }
  };

  return (
    <Animated.View entering={FadeInUp.delay(index * 100).duration(400)}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Ionicons 
                name={item.type === 'cardio' ? 'fitness' : item.type === 'strength' ? 'barbell' : 'cube'} 
                size={24} 
                color={COLORS.accent} 
              />
            </View>
            <View style={styles.titleContainer}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.type}>{item.muscleGroup.replace('_', ' ').toUpperCase()}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20' }]}>
              <Ionicons name={getStatusIcon()} size={16} color={getStatusColor()} />
              <Text style={[styles.statusText, { color: getStatusColor() }]}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </Text>
            </View>
          </View>
          
          {item.waitTime && item.status === 'occupied' && (
            <View style={styles.waitTimeContainer}>
              <Ionicons name="hourglass" size={14} color={COLORS.warning} />
              <Text style={styles.waitTimeText}>Est. wait: {item.waitTime} min</Text>
            </View>
          )}
          
          <Text style={styles.updated}>Updated {new Date(item.lastUpdated).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>
        </View>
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
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  titleContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  type: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  waitTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    alignSelf: 'flex-start',
  },
  waitTimeText: {
    fontSize: 12,
    color: COLORS.warning,
    fontWeight: '600',
    marginLeft: 4,
  },
  updated: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
    textAlign: 'right',
  },
});