import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, IconButton, useTheme } from 'react-native-paper';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  canGoBack: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack, canGoBack }) => {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {canGoBack && onBack ? (
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={onBack}
          style={styles.backButton}
        />
      ) : (
        <View style={styles.placeholder} />
      )}
      <Text style={styles.title} numberOfLines={1}>
        {title === '' ? 'Internal Storage' : title}
      </Text>
      <View style={styles.placeholder} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: {
    margin: 0,
  },
  placeholder: {
    width: 48,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
});
