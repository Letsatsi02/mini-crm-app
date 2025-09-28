import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, Button, List } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCustomers } from '../../features/customers/customersSlice';
import { fetchLeads, deleteLead } from '../../features/leads/leadsSlice';

export default function CustomerDetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const dispatch = useDispatch();
  const customer = useSelector(s => s.customers.items.find(c => c.id === id));
  const leads = useSelector(s => s.leads.items.filter(l => l.customerId === id));

  useEffect(() => { if (!customer) dispatch(fetchCustomers({ page:1 })); dispatch(fetchLeads()); }, []);

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall">{customer?.name}</Text>
      <Text>{customer?.email}</Text>
      <Text>{customer?.phone}</Text>
      <Text style={{ marginTop: 12 }}>Leads</Text>
      <FlatList
        data={leads}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <List.Item
            title={item.title}
            description={`${item.status} • ${item.value || 0}`}
            onPress={() => navigation.navigate('LeadForm', { lead: item, customerId: id })}
            right={() => <Button onPress={() => dispatch(deleteLead(item.id))}>Delete</Button>}
          />
        )}
      />
      <Button mode="contained" onPress={() => navigation.navigate('LeadForm', { customerId: id })} style={{ marginTop: 12 }}>Add Lead</Button>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex:1, padding:16 } });
