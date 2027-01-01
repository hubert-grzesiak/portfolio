import { Skeleton } from "@components/ui/skeleton";

// Mirrors the post layout (back link, header card, text column) at fluid width.
export default function Loading() {
  return (
    <main
      aria-busy="true"
      className="mx-auto w-full max-w-[1120px] px-5 pt-28 pb-16 sm:px-6 sm:pt-32"
    >
      <span className="sr-only">Loading article…</span>
      <Skeleton className="h-10 w-36 rounded-full" />
      <Skeleton className="mt-6 aspect-[4/3] w-full rounded-[32px] sm:aspect-[2/1]" />
      <div className="mt-12 max-w-[680px] space-y-4">
        {["w-full", "w-11/12", "w-full", "w-4/5", "w-full", "w-2/3"].map(
          (width, i) => (
            <Skeleton key={i} className={`h-4 rounded-full ${width}`} />
          ),
        )}
      </div>
    </main>
  );
}
