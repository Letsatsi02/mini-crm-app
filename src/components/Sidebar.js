import React, { useState } from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { Text, List, Switch, IconButton, Divider } from 'react-native-paper';
import { useTheme } from '../contexts/ThemeContext';

export default function Sidebar({ visible, onClose }) {
  const { isDarkMode = false, toggleTheme = () => {} } = useTheme() || {};
  const [settingsExpanded, setSettingsExpanded] = useState(false);

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={[styles.sidebar, isDarkMode && styles.sidebarDark]}>
          <View style={styles.header}>
            <Text variant="headlineSmall">Menu</Text>
            <IconButton icon="close" onPress={onClose} />
          </View>
          
          <List.Section>
            <List.Accordion
              title="Settings"
              left={props => <List.Icon {...props} icon="cog" />}
              expanded={settingsExpanded}
              onPress={() => setSettingsExpanded(!settingsExpanded)}
            >
              <List.Item
                title="Dark Mode"
                left={props => <List.Icon {...props} icon="theme-light-dark" />}
                right={() => (
                  <Switch
                    value={isDarkMode}
                    onValueChange={() => {
                      console.log('Switch clicked, current isDarkMode:', isDarkMode);
                      toggleTheme();
                    }}
                  />
                )}
              />
            </List.Accordion>
            
            <Divider />
            
            <List.Item
              title="Support & Help"
              left={props => <List.Icon {...props} icon="help-circle" />}
              onPress={() => alert('Support & Help - Contact us at support@minicrm.com')}
            />
          </List.Section>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-start',
  },
  sidebar: {
    width: 280,
    height: '100%',
    backgroundColor: 'white',
    paddingTop: 40,
  },
  sidebarDark: {
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});