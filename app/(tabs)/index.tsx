import React, { useState } from 'react';
import { View, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { FAB, Portal, Dialog, TextInput, Button, useTheme } from 'react-native-paper';
import { useFiles } from '../../hooks/useFiles';
import { FileList } from '../../components/FileList';
import { Header } from '../../components/Header';
import { FileItem } from '../../types/file';
import { ROOT_DIR } from '../../services/fileService';
import * as IntentLauncher from 'expo-intent-launcher';

export default function FilesScreen() {
  const {
    currentPath,
    files,
    loading,
    searchQuery,
    setSearchQuery,
    loadFiles,
    navigateUp,
    navigateToFolder,
    handleCreateFolder,
    handleDelete,
    handleRename,
    handleImport,
    shareFile,
  } = useFiles();

  const theme = useTheme();

  const [isFolderDialogVisible, setFolderDialogVisible] = useState(false);
  const [isRenameDialogVisible, setRenameDialogVisible] = useState(false);
  const [folderName, setFolderName] = useState('');
  const [newName, setNewName] = useState('');
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);

  const displayTitle = currentPath === ROOT_DIR 
    ? 'Internal Storage' 
    : currentPath.split('/').pop() || 'Files';

  const onFilePress = async (item: FileItem) => {
    if (item.isDirectory) {
      navigateToFolder(item.name);
    } else {
        // Open file natively
        try {
            await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
                data: item.uri,
                flags: 1,
            });
        } catch (e) {
            console.log("Could not open file", e);
        }
    }
  };

  const submitCreateFolder = async () => {
    if (folderName.trim()) {
      await handleCreateFolder(folderName.trim());
      setFolderName('');
      setFolderDialogVisible(false);
    }
  };

  const submitRename = async () => {
    if (selectedFile && newName.trim()) {
      await handleRename(selectedFile.uri, newName.trim());
      setNewName('');
      setSelectedFile(null);
      setRenameDialogVisible(false);
    }
  };

  const openRename = (item: FileItem) => {
      setSelectedFile(item);
      setNewName(item.name);
      setRenameDialogVisible(true);
  }

  const confirmDelete = (item: FileItem) => {
    Alert.alert(
      "Confirm Delete",
      `Are you sure you want to delete ${item.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => handleDelete(item.uri) }
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header 
        title={displayTitle} 
        onBack={navigateUp} 
        canGoBack={currentPath !== ROOT_DIR} 
      />
      
      <FileList
        files={files}
        loading={loading}
        onRefresh={loadFiles}
        onFilePress={onFilePress}
        onRename={openRename}
        onDelete={confirmDelete}
        onShare={(item) => shareFile(item.uri)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <FAB.Group
        open={false}
        visible
        icon="plus"
        actions={[
          { icon: 'folder-plus', label: 'New Folder', onPress: () => setFolderDialogVisible(true) },
          { icon: 'file-upload', label: 'Import File', onPress: handleImport },
        ]}
        onStateChange={() => {}}
        onPress={() => {}}
        style={styles.fab}
      />

      <Portal>
        <Dialog visible={isFolderDialogVisible} onDismiss={() => setFolderDialogVisible(false)}>
          <Dialog.Title>Create New Folder</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Folder Name"
              value={folderName}
              onChangeText={setFolderName}
              autoFocus
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setFolderDialogVisible(false)}>Cancel</Button>
            <Button onPress={submitCreateFolder}>Create</Button>
          </Dialog.Actions>
        </Dialog>

        <Dialog visible={isRenameDialogVisible} onDismiss={() => setRenameDialogVisible(false)}>
          <Dialog.Title>Rename</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="New Name"
              value={newName}
              onChangeText={setNewName}
              autoFocus
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setRenameDialogVisible(false)}>Cancel</Button>
            <Button onPress={submitRename}>Rename</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
