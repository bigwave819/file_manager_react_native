import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';
import { Folder, Clock, Star, Settings as SettingsIcon } from 'lucide-react-native';
import { MD3LightTheme, MD3DarkTheme, PaperProvider, useTheme } from 'react-native-paper';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Basic Paper Theme Setup
  const theme = isDark ? MD3DarkTheme : MD3LightTheme;

  return (
    <PaperProvider theme={theme}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.colors.elevation.level2,
            borderTopColor: theme.colors.surfaceVariant,
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Files',
            tabBarIcon: ({ color }) => <Folder size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="recents"
          options={{
            title: 'Recents',
            tabBarIcon: ({ color }) => <Clock size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            title: 'Favorites',
            tabBarIcon: ({ color }) => <Star size={24} color={color} />,
          }}
        />
         <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color }) => <SettingsIcon size={24} color={color} />,
          }}
        />
      </Tabs>
    </PaperProvider>
  );
}
