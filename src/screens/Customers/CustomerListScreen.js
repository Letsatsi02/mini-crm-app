import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Searchbar, FAB, List, ActivityIndicator } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCustomers } from '../../features/customers/customersSlice';

export default function CustomerListScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, loading, page, total } = useSelector(s => s.customers);
  const [query, setQuery] = useState('');

  useEffect(() => { dispatch(fetchCustomers({ page: 1, q: '' })); }, []);

  const loadMore = () => { if (items.length < total) dispatch(fetchCustomers({ page: page + 1, q: query })); };

  const onSearch = (q) => { setQuery(q); dispatch(fetchCustomers({ page: 1, q })); };

  return (
    <View style={{ flex: 1 }}>
      <Searchbar placeholder="Search by name or email" value={query} onChangeText={onSearch} />
      {loading && page === 1 ? <ActivityIndicator style={{ marginTop: 20 }} /> : (
        <FlatList
          data={items}
          keyExtractor={(i) => String(i.id)}
          renderItem={({ item }) => (
            <List.Item
              title={item.name}
              description={`${item.email} • ${item.phone || ''}`}
              onPress={() => navigation.navigate('CustomerDetails', { id: item.id })}
            />
          )}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
        />
      )}
      <FAB icon="plus" style={styles.fab} onPress={() => navigation.navigate('CustomerForm')} />
    </View>
  );
}

const styles = StyleSheet.create({ fab: { position: 'absolute', right: 16, bottom: 16 } });
