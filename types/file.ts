export interface FileItem {
  id: string;
  name: string;
  uri: string;
  isDirectory: boolean;
  size?: number;
  modificationTime?: number;
  type?: string;
}

export type SortOption = 'name' | 'date' | 'size';

export interface FileStats {
  totalItems: number;
  totalSize: number;
}
