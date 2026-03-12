import React from 'react';
import { View, StyleSheet, TouchableOpacity, FlatList, RefreshControl } from 'react-native';
import { Text, Searchbar, useTheme } from 'react-native-paper';
import { ChevronDown, Search } from 'lucide-react-native';
import { FileItem } from '../types/file';
import { FileItemRow } from './FileItem';

interface FileListProps {
  files: FileItem[];
  loading: boolean;
  onRefresh: () => void;
  onFilePress: (item: FileItem) => void;
  onFileLongPress?: (item: FileItem) => void;
  onRename?: (item: FileItem) => void;
  onDelete?: (item: FileItem) => void;
  onMove?: (item: FileItem) => void;
  onShare?: (item: FileItem) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const FileList: React.FC<FileListProps> = ({
  files,
  loading,
  onRefresh,
  onFilePress,
  onFileLongPress,
  onRename,
  onDelete,
  onMove,
  onShare,
  searchQuery,
  onSearchChange,
}) => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      {onSearchChange !== undefined && (
        <Searchbar
          placeholder="Search files"
          onChangeText={onSearchChange}
          value={searchQuery || ''}
          style={styles.searchbar}
          icon={() => <Search size={20} color={theme.colors.onSurfaceVariant} />}
        />
      )}

      {files.length === 0 && !loading ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No files or folders found</Text>
        </View>
      ) : (
        <FlatList
          data={files}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <FileItemRow
              item={item}
              onPress={() => onFilePress(item)}
              onLongPress={() => onFileLongPress && onFileLongPress(item)}
              onRename={onRename}
              onDelete={onDelete}
              onMove={onMove}
              onShare={onShare}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={onRefresh} />
          }
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchbar: {
    margin: 16,
    borderRadius: 12,
  },
  listContent: {
    paddingBottom: 80, // Space for FAB
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
  },
});
