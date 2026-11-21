import Image from "next/image";
import type { ComponentProps } from "react";
import * as runtime from "react/jsx-runtime";
import { Callout } from "./Callout";
import { CompareDemo } from "./CompareDemoLazy";
import { FileTree } from "./mdx/FileTree";
import { GlassDemo } from "./mdx/GlassDemo";

const useMDXComponent = (code: string) => {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
};

const components = {
  table: (props: ComponentProps<"table">) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
  Image,
  Callout,
  CompareDemo,
  FileTree,
  GlassDemo,
};

interface MdxProps {
  code: string;
}

export function MDXContent({ code }: MdxProps) {
  const Component = useMDXComponent(code);
  return <Component components={components} />;
}
