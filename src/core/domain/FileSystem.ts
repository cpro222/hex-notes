export type NodeType = 'file' | 'folder';

export interface FileSystemNode {
    id: string;
    parentId: string | null;
    name: string;
    type: NodeType;
    content?: string; // Only files have content
    children?: FileSystemNode[]; // Folders have children
    isOpen?: boolean; // UI state persisted in domain for simplicity
}

// Domain Service: Pure function to find a node recursively
export const findNode = (nodes: FileSystemNode[], id: string): FileSystemNode | null => {
    for (const node of nodes) {
        if (node.id === id) return node;
        if (node.children) {
            const found = findNode(node.children, id);
            if (found) return found;
        }
    }
    return null;
};