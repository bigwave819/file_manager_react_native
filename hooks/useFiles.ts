import { useState, useCallback, useEffect } from 'react';
import * as FileSystem from 'expo-file-system';
import { FileItem, SortOption } from '../types/file';
import { getFiles, createFolder, deleteFileOrFolder, renameFile, moveFile, ROOT_DIR, importFile, shareFile } from '../services/fileService';

export const useFiles = (initialPath: string = ROOT_DIR) => {
  const [currentPath, setCurrentPath] = useState(initialPath);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const loadFiles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let fetchedFiles = await getFiles(currentPath, sortBy, sortAsc);
      
      if (searchQuery) {
          fetchedFiles = fetchedFiles.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));
      }
      
      setFiles(fetchedFiles);
    } catch (err: any) {
      setError(err.message || 'Failed to load files');
    } finally {
      setLoading(false);
    }
  }, [currentPath, sortBy, sortAsc, searchQuery]);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  const navigateToFolder = (folderName: string) => {
    const newPath = `${currentPath}${currentPath.endsWith('/') ? '' : '/'}${folderName}`;
    setCurrentPath(newPath);
  };

  const navigateUp = () => {
    if (currentPath === ROOT_DIR) return;
    const parts = currentPath.split('/');
    parts.pop();
    const parentPath = parts.join('/');
    setCurrentPath(parentPath || ROOT_DIR);
  };

  const handleCreateFolder = async (name: string) => {
    try {
      await createFolder(currentPath, name);
      await loadFiles();
      return true;
    } catch (e: any) {
      setError(e.message);
      return false;
    }
  };

  const handleDelete = async (uri: string) => {
     try {
       await deleteFileOrFolder(uri);
       await loadFiles();
     } catch (e: any) {
         setError(e.message);
     }
  };

  const handleRename = async (uri: string, newName: string) => {
      try {
          await renameFile(uri, newName);
          await loadFiles();
      } catch (e: any) {
          setError(e.message);
      }
  };

  const handleImport = async () => {
      try {
          const res = await importFile(currentPath);
          if (res) {
              await loadFiles();
          }
      } catch (e: any) {
          setError(e.message);
      }
  }

  return {
    currentPath,
    files,
    loading,
    error,
    sortBy,
    setSortBy,
    sortAsc,
    setSortAsc,
    searchQuery,
    setSearchQuery,
    loadFiles,
    navigateToFolder,
    navigateUp,
    handleCreateFolder,
    handleDelete,
    handleRename,
    handleImport,
    shareFile
  };
};
