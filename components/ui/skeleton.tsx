import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl bg-white/[0.06] ring-1 ring-white/10 ring-inset motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
