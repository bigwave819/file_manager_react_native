import React from 'react';
import { View, StyleSheet, SafeAreaView, Text } from 'react-native';
import { FolderClock } from 'lucide-react-native';
import { Header } from '../../components/Header';
import { useTheme } from 'react-native-paper';

export default function RecentsScreen() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Recent Files" canGoBack={false} />
      
      <View style={styles.content}>
        <FolderClock size={64} color={theme.colors.onSurfaceVariant} style={styles.icon} />
        <Text style={[styles.title, { color: theme.colors.onSurface }]}>No Recent Files</Text>
        <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
          Files you open will appear here for quick access.
        </Text>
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  icon: {
    marginBottom: 24,
    opacity: 0.5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
  },
});
