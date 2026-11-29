"use client";

import { Background, Controls, Handle, MarkerType, Position, ReactFlow, type Edge, type Node, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

// ponytail: hand-written from the links in each page's source. Update it when a page or link changes.
// app/page.tsx is left out because next.config.ts rewrites / to index.html, so it never shows.
// /flow is left out because previewing itself would nest forever.
const pages = [
  { id: "design", x: 0, y: 160, path: "/design", title: "Design System" },
  { id: "product", x: 560, y: 360, path: "/products/british-beef-mince", title: "Product Detail · /products/[slug]" },
  { id: "storefront", x: 1120, y: 0, path: "/", title: "Storefront" },
  { id: "notfound", x: 1120, y: 520, path: "/products/nope", title: "404 · unknown slug" },
  { id: "docs", x: 0, y: 560, path: "/docs", title: "API Docs · Swagger UI" },
  { id: "erd", x: 560, y: 760, path: "/mermaid.html", title: "Database · ER Diagram" },
];

// The page renders at desktop width, then shrinks to fit the node
const W = 1280, H = 900, SCALE = 0.3;

type PageNode = Node<{ path: string; title: string }, "page">;

function PagePreview({ data }: NodeProps<PageNode>) {
  return (
    <div className="overflow-hidden rounded-md border border-(--c-hairline) bg-(--c-canvas) shadow-(--shadow-raised)">
      <Handle type="target" position={Position.Left} />
      <div className="flex items-center justify-between gap-3 border-b border-(--c-hairline) px-3 py-1.5 text-xs">
        <strong>{data.title}</strong>
        <a href={data.path} className="nodrag text-(--c-accent) underline">{data.path}</a>
      </div>
      <div style={{ width: W * SCALE, height: H * SCALE }}>
        {/* pointer-events-none so dragging the node works over the iframe */}
        <iframe src={data.path} title={data.title} width={W} height={H} className="pointer-events-none origin-top-left" style={{ transform: `scale(${SCALE})` }} />
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeTypes = { page: PagePreview };

const nodes: PageNode[] = pages.map(({ id, x, y, path, title }) => ({ id, type: "page", position: { x, y }, data: { path, title } }));

const link = (source: string, target: string, label: string, dashed = false): Edge => ({
  id: `${source}-${target}`,
  source,
  target,
  label,
  markerEnd: { type: MarkerType.ArrowClosed },
  animated: dashed,
});

const edges: Edge[] = [
  link("design", "storefront", "nav: Storefront ↗"),
  link("design", "product", "nav: Product Page ↗"),
  link("product", "storefront", "SiteHeader logo + nav, Breadcrumb Home / category"),
  link("product", "notfound", "unknown slug", true),
];

export default function FlowPage() {
  return (
    <div className="h-screen">
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
