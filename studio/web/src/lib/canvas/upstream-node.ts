import type { CanvasConnection, CanvasNodeData } from "@/types/canvas";

// Connection order breaks ties within a breadth-first layer. Map construction
// stays local to this retry, so edits and undo cannot leave stale graph data.
export function findUpstreamNode(
    nodeId: string,
    nodes: CanvasNodeData[],
    connections: CanvasConnection[],
    match: (node: CanvasNodeData) => boolean,
) {
    const incoming = new Map<string, string[]>();
    for (const { fromNodeId, toNodeId } of connections) {
        const sources = incoming.get(toNodeId);
        if (sources) sources.push(fromNodeId);
        else incoming.set(toNodeId, [fromNodeId]);
    }
    const direct = incoming.get(nodeId);
    if (!direct) return null;

    const byId = new Map<string, CanvasNodeData>();
    for (const node of nodes) {
        if (!byId.has(node.id)) byId.set(node.id, node);
    }
    // JS Set iterators visit new entries in insertion order and ignore repeats.
    const queue = new Set(direct);
    for (const id of queue) {
        const node = byId.get(id);
        if (node && match(node)) return node;
        for (const parent of incoming.get(id) ?? []) queue.add(parent);
    }
    return null;
}
