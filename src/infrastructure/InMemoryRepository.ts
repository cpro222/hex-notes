import type { FileRepository } from "../core/ports/FileRepository.ts";
import type { FileSystemNode } from "../core/domain/FileSystem.ts";

const MOCK_DATA: FileSystemNode[] = [
  {
    id: "root-1", parentId: null, name: "Projects", type: "folder", isOpen: true,
    children: [
      { id: "p-1", parentId: "root-1", name: "BitSentry", type: "folder", children: [] },
      { id: "p-2", parentId: "root-1", name: "Zion", type: "folder", isOpen: true, children: [
          { id: "f-1", parentId: "p-2", name: "website.md", type: "file", content: "# Zion Website\n\n- [ ] Design System\n- [ ] Hero Section" }
        ]
      }
    ]
  },
  {
    id: "root-2", parentId: null, name: "Personal", type: "folder", isOpen: true,
    children: [
      { id: "f-2", parentId: "root-2", name: "journal.md", type: "file", content: "Today was a good day." },
      { id: "f-3", parentId: "root-2", name: "coffee.md", type: "file", content: "# Coffee\n\n## Robusta\nStronger characteristics, earthy, chocolaty\n\n## Arabica\nMore acidic" }
    ]
  }
];

export class InMemoryRepository implements FileRepository {
  private data = JSON.parse(JSON.stringify(MOCK_DATA)); // Deep copy

  async getAll(): Promise<FileSystemNode[]> {
    return new Promise((resolve) => setTimeout(() => resolve(this.data), 100)); // Simulate delay
  }

  async saveContent(fileId: string, content: string): Promise<void> {
    console.log(`[Persisting] File ${fileId} updated:`, content.substring(0, 20) + "...");
    return Promise.resolve();
  }
}