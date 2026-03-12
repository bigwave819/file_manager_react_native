import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';
import * as DocumentPicker from 'expo-document-picker';
import { FileItem, SortOption } from '../types/file';

export const ROOT_DIR = FileSystem.documentDirectory || ''; // Fallback for types although it's always string in sdk <=54, in 55 it's a Directory object. 
// We will keep 'ROOT_DIR' as string for our app state, but use it to construct actual FileSystem.Directory objects when calling API.
const getAppDirectory = () => {
    try {
        return FileSystem.documentDirectory || FileSystem.cacheDirectory || '';
    } catch {
        return '';
    }
};

export const documentDirectory = getAppDirectory();


export const ensureDirExists = async (dirInfo: string) => {
  const dir = await FileSystem.getInfoAsync(dirInfo);
  if (!dir.exists) {
    await FileSystem.makeDirectoryAsync(dirInfo, { intermediates: true });
  }
};

export const getFiles = async (dirUri: string, sort: SortOption = 'name', asc = true): Promise<FileItem[]> => {
  try {
    const files = await FileSystem.readDirectoryAsync(dirUri);
    const fileItems: FileItem[] = [];

    for (const fileName of files) {
        const fileUri = `${dirUri}${dirUri.endsWith('/') ? '' : '/'}${fileName}`;
        const fileInfo = await FileSystem.getInfoAsync(fileUri);
        
        fileItems.push({
            id: fileUri,
            name: fileName,
            uri: fileUri,
            isDirectory: fileInfo.exists && fileInfo.isDirectory,
            size: fileInfo.exists ? fileInfo.size : undefined,
            modificationTime: fileInfo.exists ? fileInfo.modificationTime : undefined,
            type: fileInfo.exists && !fileInfo.isDirectory ? getExtension(fileName) : undefined
        });
    }

    return fileItems.sort((a, b) => {
        // Folders always first
        if (a.isDirectory && !b.isDirectory) return -1;
        if (!a.isDirectory && b.isDirectory) return 1;

        let res = 0;
        if (sort === 'name') {
            res = a.name.localeCompare(b.name);
        } else if (sort === 'size') {
            res = (a.size || 0) - (b.size || 0);
        } else if (sort === 'date') {
            res = (a.modificationTime || 0) - (b.modificationTime || 0);
        }
        return asc ? res : -res;
    });
  } catch (error) {
    console.error("Error reading directory:", error);
    return [];
  }
};

const getExtension = (fileName: string) => {
    const parts = fileName.split('.');
    return parts.length > 1 ? parts.pop()?.toLowerCase() : 'unknown';
}

export const createFolder = async (currentPath: string, folderName: string) => {
    const newUri = `${currentPath}${currentPath.endsWith('/') ? '' : '/'}${folderName}`;
    await FileSystem.makeDirectoryAsync(newUri);
    return newUri;
};

export const renameFile = async (currentUri: string, newName: string) => {
    const pathParts = currentUri.split('/');
    pathParts.pop(); // remove old name
    const newPath = `${pathParts.join('/')}/${newName}`;
    await FileSystem.moveAsync({
        from: currentUri,
        to: newPath
    });
    return newPath;
}

export const deleteFileOrFolder = async (uri: string) => {
    await FileSystem.deleteAsync(uri, { idempotent: true });
};

export const moveFile = async (sourceUri: string, targetDirUri: string) => {
    const fileName = sourceUri.split('/').pop();
    const targetUri = `${targetDirUri}${targetDirUri.endsWith('/') ? '' : '/'}${fileName}`;
    await FileSystem.moveAsync({
        from: sourceUri,
        to: targetUri
    });
    return targetUri;
};

export const shareFile = async (uri: string) => {
    if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri);
    }
};

// Pick a file from the device to copy into the app's document directory
export const importFile = async (targetDirUri: string) => {
     const result = await DocumentPicker.getDocumentAsync({
         copyToCacheDirectory: false,
     });

     if (!result.canceled && result.assets && result.assets.length > 0) {
         const asset = result.assets[0];
         const targetUri = `${targetDirUri}${targetDirUri.endsWith('/') ? '' : '/'}${asset.name}`;
         await FileSystem.copyAsync({
             from: asset.uri,
             to: targetUri
         });
         return targetUri;
     }
     return null;
};
