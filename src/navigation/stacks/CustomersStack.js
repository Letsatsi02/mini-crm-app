import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CustomerListScreen from '../../screens/Customers/CustomerListScreen';
import CustomerDetailsScreen from '../../screens/Customers/CustomerDetailsScreen';
import CustomerForm from '../../screens/Customers/CustomerForm';
import LeadForm from '../../screens/Leads/LeadForm';

const Stack = createStackNavigator();

export default function CustomersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CustomerList" component={CustomerListScreen} options={{ title: 'Customers' }} />
      <Stack.Screen name="CustomerDetails" component={CustomerDetailsScreen} options={{ title: 'Customer' }} />
      <Stack.Screen name="CustomerForm" component={CustomerForm} options={{ title: 'Customer Form' }} />
      <Stack.Screen name="LeadForm" component={LeadForm} options={{ title: 'Lead Form' }} />
    </Stack.Navigator>
  );
}
