"use client";

// Client component: the lucide icon components it hands to BranchedMenu can't cross the server/client boundary.
import BranchedMenu, { type BranchedMenuItem } from "@/components/reactbits/BranchedMenu";
import { File, FileCode, FileJson, FileText, Folder, FolderOpen } from "lucide-react";

type Node = BranchedMenuItem & { children?: Node[] };

interface FileTreeProps {
  /**
   * One entry per line, nested by indentation; folders end with "/". In MDX, indent the whole tree by
   * 4 spaces (MDX strips 2 from continuation lines), or nesting comes out wrong without a warning.
   */
  tree: string;
  /** Full path of the file to mark, e.g. "app/(home)/page.tsx". */
  highlight?: string;
  /** Full paths of folders that start closed, e.g. "app/api". */
  collapsed?: string[];
  caption?: string;
}

const icon = { size: 16, strokeWidth: 1.8 };

const fileIcon = (name: string) => {
  if (/\.(tsx?|jsx?|mjs|css)$/.test(name)) return <FileCode {...icon} />;
  if (name.endsWith(".json")) return <FileJson {...icon} />;
  if (/\.mdx?$/.test(name)) return <FileText {...icon} />;
  return <File {...icon} />;
};

/** Turns the indented `tree` string into nested items; each value is the entry's full path. */
export function parseTree(source: string): Node[] {
  const root: Node[] = [];
  const stack = [{ indent: -1, path: "", children: root }];
  for (const line of source.split("\n")) {
    const name = line.trim();
    if (!name) continue;
    const indent = line.search(/\S/);
    while (indent <= stack[stack.length - 1].indent) stack.pop();
    const parent = stack[stack.length - 1];
    const folder = name.endsWith("/");
    const label = folder ? name.slice(0, -1) : name;
    const value = parent.path + label;
    if (folder) {
      const children: Node[] = [];
      parent.children.push({
        label,
        value,
        icon: <Folder {...icon} />,
        openIcon: <FolderOpen {...icon} />,
        children,
      });
      stack.push({ indent, path: `${value}/`, children });
    } else {
      parent.children.push({ label, value, icon: fileIcon(label) });
    }
  }
  return root;
}

const folderPaths = (nodes: Node[]): string[] =>
  nodes.flatMap((n) => (n.children ? [n.value!, ...folderPaths(n.children)] : []));

// Server component: the whole tree is in the SSR HTML as nested lists; only the
// expand/highlight state lives in the client BranchedMenu.
export function FileTree({ tree, highlight, collapsed = [], caption }: FileTreeProps) {
  const items = parseTree(tree);
  return (
    <figure className="not-prose liquid-glass my-8 rounded-[24px] p-4 sm:p-6">
      <div className="overflow-x-auto font-mono">
        <BranchedMenu
          items={items}
          defaultOpen={folderPaths(items).filter((p) => !collapsed.includes(p))}
          defaultActive={highlight}
          color="#ffffff"
          mutedColor="rgb(255 255 255 / 0.68)"
          accentColor="#a9c2ff"
          lineColor="#363e57"
          width={720}
          rowHeight={30}
          indent={30}
          trunk={8}
          radius={7}
          fontSize={13}
        />
      </div>
      {caption ? (
        <figcaption className="mt-4 border-t border-white/10 pt-4 text-[13px] leading-relaxed text-white/65">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
