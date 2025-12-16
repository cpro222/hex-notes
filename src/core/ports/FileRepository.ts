import type { FileSystemNode } from "../domain/FileSystem.ts";

export interface FileRepository {
  getAll(): Promise<FileSystemNode[]>;
  saveContent(fileId: string, content: string): Promise<void>;
}