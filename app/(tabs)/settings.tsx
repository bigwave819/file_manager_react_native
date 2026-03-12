import React from 'react';
import { View, StyleSheet, SafeAreaView, Linking } from 'react-native';
import { Text, List, Divider, useTheme, Switch } from 'react-native-paper';
import { FolderHeart, ShieldAlert, BadgeInfo } from 'lucide-react-native';
import { Header } from '../../components/Header';

export default function SettingsScreen() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Settings" canGoBack={false} />
      
      <View style={styles.content}>
        <List.Section>
          <List.Subheader>Appearance</List.Subheader>
          <List.Item
            title="Dark Theme"
            description="Use dark colors for the application"
            left={() => <List.Icon icon="theme-light-dark" color={theme.colors.onSurfaceVariant} />}
            right={() => <Switch value={theme.dark} onValueChange={() => {}} disabled />}
          />
        </List.Section>
        
        <Divider />
        
        <List.Section>
          <List.Subheader>About</List.Subheader>
          <List.Item
            title="Version"
            description="1.0.0"
            left={() => <List.Icon icon={() => <BadgeInfo size={24} color={theme.colors.onSurfaceVariant}/>} />}
          />
          <List.Item
            title="Privacy Policy"
            left={() => <List.Icon icon={() => <ShieldAlert size={24} color={theme.colors.onSurfaceVariant}/>} />}
            onPress={() => Linking.openURL('https://expo.dev')}
          />
           <List.Item
            title="Storage Permissions"
             description="Manage app access to files"
            left={() => <List.Icon icon={() => <FolderHeart size={24} color={theme.colors.onSurfaceVariant}/>} />}
            onPress={() => Linking.openSettings()}
          />
        </List.Section>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
