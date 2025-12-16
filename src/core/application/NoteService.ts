import type { FileRepository } from "../ports/FileRepository";
import type { FileSystemNode } from "../domain/FileSystem";

export class NoteService {
  private repository: FileRepository;

  constructor(repository: FileRepository) {
    this.repository = repository;
  }

  async loadFiles(): Promise<FileSystemNode[]> {
    return this.repository.getAll();
  }

  async saveNote(fileId: string, content: string): Promise<void> {
    return this.repository.saveContent(fileId, content);
  }
}