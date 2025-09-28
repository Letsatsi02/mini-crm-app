import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CustomersStack from './stacks/CustomersStack';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import { IconButton } from 'react-native-paper';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Customers" component={CustomersStack} options={{ tabBarIcon: ({ color }) => <IconButton icon="account-multiple" /> }} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ tabBarIcon: ({ color }) => <IconButton icon="chart-pie" /> }} />
    </Tab.Navigator>
  );
}
