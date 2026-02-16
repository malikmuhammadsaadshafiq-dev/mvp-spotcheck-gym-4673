import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming,
  withDelay
} from 'react-native-reanimated';
import { colors } from '../constants/theme';

interface Props {
  text: string;
  style?: any;
  delay?: number;
}

export const TypeWriter: React.FC<Props> = ({ text, style, delay = 0 }) => {
  const widthProgress = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 100 }));
    widthProgress.value = withDelay(delay, withTiming(100, { duration: 3500 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${widthProgress.value}%`,
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.textContainer, animatedStyle]}>
        <Text style={[styles.text, style]} numberOfLines={1}>
          {text}
        </Text>
      </Animated.View>
      <View style={styles.cursor} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    overflow: 'hidden',
  },
  text: {
    color: colors.accent,
    fontSize: 24,
    fontWeight: 'bold',
  },
  cursor: {
    width: 3,
    height: 24,
    backgroundColor: colors.accent,
    marginLeft: 2,
  },
});