import React, { useMemo, useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, Button, Avatar, IconButton } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { fetchLeads } from '../../features/leads/leadsSlice';
import { logout } from '../../features/auth/authSlice';
import { useTheme } from '../../contexts/ThemeContext';
import Sidebar from '../../components/Sidebar';

export default function DashboardScreen() {
  const dispatch = useDispatch();
  const leads = useSelector(s => s.leads.items);
  const user = useSelector(s => s.auth.user);
  const { isDarkMode = false } = useTheme() || {};
  const [sidebarVisible, setSidebarVisible] = useState(false);

  useEffect(() => {
    dispatch(fetchLeads());
  }, []);

  const byStatus = useMemo(() => leads.reduce((acc, l) => { acc[l.status] = (acc[l.status] || 0) + 1; return acc; }, {}), [leads]);
  const totalValue = useMemo(() => leads.reduce((s, l) => s + Number(l.value || 0), 0), [leads]);

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark]}>
      <View style={styles.header}>
        <IconButton 
          icon="menu" 
          onPress={() => setSidebarVisible(true)}
          style={styles.menuButton}
        />
        <Text variant="headlineSmall" style={styles.title}>Dashboard</Text>
        <Button mode="outlined" onPress={() => dispatch(logout())} compact>
          Logout
        </Button>
      </View>
      
      {user && (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.welcomeRow}>
              <Avatar.Text 
                size={40} 
                label={(user.name || user.email).charAt(0).toUpperCase()} 
                style={styles.avatar}
              />
              <Text variant="titleMedium" style={styles.welcomeText}>
                Welcome, {user.name || user.email}!
              </Text>
            </View>
          </Card.Content>
        </Card>
      )}
      
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">Summary</Text>
          <Text>Total leads: {leads.length}</Text>
          <Text>Total value: ${totalValue}</Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">Leads by Status</Text>
          {Object.keys(byStatus).length > 0 ? (
            Object.keys(byStatus).map(status => (
              <Text key={status}>{status}: {byStatus[status]}</Text>
            ))
          ) : (
            <Text>No leads yet</Text>
          )}
        </Card.Content>
      </Card>
      
      <Sidebar 
        visible={sidebarVisible} 
        onClose={() => setSidebarVisible(false)} 
      />
    </View>
  );
}

const styles = StyleSheet.create({ 
  container: { flex: 1, padding: 16 }, 
  containerDark: { backgroundColor: '#121212' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  menuButton: { marginLeft: -8 },
  title: { flex: 1, marginLeft: 8 },
  card: { marginBottom: 16 },
  welcomeRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { marginRight: 12 },
  welcomeText: { flex: 1 }
});
