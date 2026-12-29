import { strict as assert } from "node:assert";
import { test } from "node:test";
import { findUpstreamNode } from "../src/lib/canvas/upstream-node.ts";
import { createUserStorage, databaseName } from "../src/integration/storage-scope.ts";
import { getStudioUser, setStudioUser } from "../src/integration/identity.ts";

test("browser credentials and config remain separate for two users", () => {
    const data = new Map<string, string>([["auth_token", "console-token"]]);
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); }, removeItem: (key: string) => { data.delete(key); } };
    const alice = createUserStorage(storage, 1);
    const bob = createUserStorage(storage, 2);
    alice.setItem("api-config", "alice-key");
    bob.setItem("api-config", "bob-key");
    assert.equal(alice.getItem("api-config"), "alice-key");
    assert.equal(bob.getItem("api-config"), "bob-key");
    alice.removeItem("api-config");
    assert.equal(alice.getItem("api-config"), null);
    assert.equal(bob.getItem("api-config"), "bob-key");
    assert.equal(data.get("auth_token"), "console-token");
    assert.notEqual(databaseName(1), databaseName(2));
    assert.notEqual(databaseName(1), databaseName(1, "infinite-canvas-plugins"));
});

test("unverified or changed identities cannot hydrate another user's stores", () => {
    assert.throws(() => getStudioUser());
    assert.throws(() => databaseName(0));
    assert.throws(() => databaseName(NaN));
    assert.throws(() => setStudioUser({ id: -1 }));
    setStudioUser({ id: 42 });
    assert.equal(getStudioUser().id, 42);
    assert.doesNotThrow(() => setStudioUser({ id: 42 }));
    assert.throws(() => setStudioUser({ id: 43 }));
});

test("retry resolves the nearest configuration in connection order, even across cycles and missing nodes", () => {
    const node = (id: string, type = "config") => ({ id, type, title: id, width: 1, height: 1, position: { x: 0, y: 0 } });
    const edge = (fromNodeId: string, toNodeId: string) => ({ id: fromNodeId + toNodeId, fromNodeId, toNodeId });
    const nodes = [node("target", "image"), node("far"), node("near"), node("tie")];
    const edges = [edge("missing", "target"), edge("far", "missing"), edge("target", "missing"), edge("near", "target"), edge("tie", "target")];
    const isConfig = (item: { type: string }) => item.type === "config";
    assert.equal(findUpstreamNode("target", nodes, edges, isConfig), nodes[2]);
    assert.equal(findUpstreamNode("target", nodes, edges.slice(0, 3), isConfig), nodes[1]);
    assert.equal(findUpstreamNode("target", nodes, [edges[0], edges[2]], isConfig), null);
});

test("retry accesses each connection a bounded number of times on a deep canvas", () => {
    const count = 512;
    const nodes = Array.from({ length: count }, (_, i) => ({ id: String(i), type: "text", title: "", width: 1, height: 1, position: { x: 0, y: 0 } }));
    let reads = 0;
    const edges = nodes.slice(1).map(({ id }, i) => ({
        id,
        fromNodeId: String(i),
        get toNodeId() { reads++; return id; },
    }));
    assert.equal(findUpstreamNode(String(count - 1), nodes, edges, (n) => n.id === "0"), nodes[0]);
    assert.ok(reads <= 3 * count, "retry must avoid rescanning the entire graph for each upstream node");
});
