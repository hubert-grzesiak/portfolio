import { cn } from "@lib/utils";
import type { ReactNode } from "react";

// Glass browser window around a raw screenshot. The toolbar is decoration, so it is hidden from AT.
const BrowserFrame = ({
  url,
  children,
  className,
}: {
  url?: string;
  children: ReactNode;
  className?: string;
}) => (
  <div className={cn("liquid-glass rounded-[24px] p-1.5 sm:p-2", className)}>
    <div
      aria-hidden="true"
      className="flex items-center gap-3 px-2.5 pt-1 pb-2 sm:px-3 sm:pb-2.5"
    >
      <span className="flex w-12 shrink-0 gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
      </span>
      {url && (
        <span className="mx-auto truncate rounded-full bg-white/[0.07] px-4 py-1 text-[11px] text-white/60 sm:text-[12px]">
          {url}
        </span>
      )}
      <span className="w-12 shrink-0" />
    </div>
    <div className="overflow-hidden rounded-[16px] sm:rounded-[18px]">
      {children}
    </div>
  </div>
);

export default BrowserFrame;
