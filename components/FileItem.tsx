import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, IconButton, useTheme, Menu } from 'react-native-paper';
import { File, Image as ImageIcon, Video, Music, FileText, Settings, Folder } from 'lucide-react-native';
import { format } from 'date-fns';
import { FileItem } from '../types/file';

interface FileItemRowProps {
  item: FileItem;
  onPress: () => void;
  onLongPress?: () => void;
  onRename?: (item: FileItem) => void;
  onDelete?: (item: FileItem) => void;
  onShare?: (item: FileItem) => void;
  onMove?: (item: FileItem) => void;
}

export const formatBytes = (bytes: number, decimals = 2) => {
    if (!+bytes) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
};

export const FileItemRow: React.FC<FileItemRowProps> = ({ item, onPress, onLongPress, onRename, onDelete, onShare, onMove }) => {
  const [visible, setVisible] = React.useState(false);
  const theme = useTheme();

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const getIcon = () => {
    const size = 24;
    const color = theme.colors.primary;
    
    if (item.isDirectory) return <Folder size={size} color={theme.colors.secondary} fill={theme.colors.secondaryContainer} />;
    
    switch (item.type) {
      case 'png':
      case 'jpg':
      case 'jpeg':
      case 'gif':
      case 'webp':
          return <ImageIcon size={size} color={theme.colors.tertiary} />;
      case 'mp4':
      case 'mov':
      case 'avi':
      case 'mkv':
          return <Video size={size} color={theme.colors.error} />;
      case 'mp3':
      case 'wav':
      case 'm4a':
          return <Music size={size} color={theme.colors.primary} />;
      case 'txt':
      case 'md':
      case 'pdf':
      case 'doc':
      case 'docx':
          return <FileText size={size} color={theme.colors.secondary} />;
      default:
          return <File size={size} color={color} />;
    }
  };

  const formattedDate = item.modificationTime ? format(new Date(item.modificationTime * 1000), 'MMM d, yyyy') : '';
  const formattedSize = item.size ? formatBytes(item.size) : '';

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress} 
      onLongPress={onLongPress ? onLongPress : openMenu}
    >
      <View style={[styles.iconContainer, { backgroundColor: theme.colors.surfaceVariant }]}>
        {getIcon()}
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.name} numberOfLines={1} ellipsizeMode="middle">{item.name}</Text>
        <View style={styles.detailsContainer}>
          {item.modificationTime && <Text style={styles.details}>{formattedDate}</Text>}
          {!item.isDirectory && item.size !== undefined && (
            <>
              <Text style={styles.dot}> • </Text>
              <Text style={styles.details}>{formattedSize}</Text>
            </>
          )}
        </View>
      </View>
      
      <Menu
          visible={visible}
          onDismiss={closeMenu}
          anchor={
             <IconButton icon="dots-vertical" size={20} onPress={openMenu} />
          }>
          {onRename && <Menu.Item onPress={() => { closeMenu(); onRename(item); }} title="Rename" />}
          {onMove && <Menu.Item onPress={() => { closeMenu(); onMove(item); }} title="Move" />}
          {!item.isDirectory && onShare && <Menu.Item onPress={() => { closeMenu(); onShare(item); }} title="Share" />}
          {onDelete && <Menu.Item onPress={() => { closeMenu(); onDelete(item); }} title="Delete" titleStyle={{ color: theme.colors.error }} />}
      </Menu>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  detailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  details: {
    fontSize: 12,
    color: '#888',
  },
  dot: {
    fontSize: 12,
    color: '#888',
  }
});
