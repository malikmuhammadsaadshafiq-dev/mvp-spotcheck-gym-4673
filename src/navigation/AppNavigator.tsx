import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import EquipmentScreen from '../screens/EquipmentScreen';
import ReportScreen from '../screens/ReportScreen';
import ProgressScreen from '../screens/ProgressScreen';
import AddRecordScreen from '../screens/AddRecordScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function EquipmentStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen 
        name="EquipmentList" 
        component={EquipmentScreen} 
        options={{ title: 'Floor Map' }}
      />
      <Stack.Screen 
        name="Report" 
        component={ReportScreen} 
        options={{ title: 'Report Status' }}
      />
    </Stack.Navigator>
  );
}

function ProgressStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen 
        name="ProgressList" 
        component={ProgressScreen} 
        options={{ title: 'Personal Records' }}
      />
      <Stack.Screen 
        name="AddRecord" 
        component={AddRecordScreen} 
        options={{ title: 'Add Record' }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';
          
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Equipment') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Progress') {
            iconName = focused ? 'trophy' : 'trophy-outline';
          }
          
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          color: colors.text,
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'SpotCheck' }}
      />
      <Tab.Screen 
        name="Equipment" 
        component={EquipmentStack} 
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Progress" 
        component={ProgressStack} 
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}