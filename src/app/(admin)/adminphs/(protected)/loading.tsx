import { Skeleton } from "@/components/ui/skeleton";

export default function AdminLoading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Ładowanie">
      <div className="space-y-2 border-b pb-5">
        <Skeleton className="h-8 w-48" />

        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({
          length: 3,
        }).map((_, index) => (
          <div
            key={index}
            className="rounded-lg border bg-[var(--admin-surface)] p-5"
          >
            <Skeleton className="h-4 w-20" />

            <Skeleton className="mt-3 h-7 w-28" />
          </div>
        ))}
      </div>
    </div>
  );
}
