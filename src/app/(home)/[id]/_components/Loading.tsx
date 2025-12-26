import { Skeleton } from "@/components/ui/skeleton";

export function ProductDetailSkeleton() {
  return (
    <div className="pb-5">
      <div className="p-5 border-b border-gray-200 flex items-center">
        <Skeleton className="bg-slate-200 h-8 w-48" />
      </div>

      <div className="lg:px-28 md:px-16 px-4 min-h-screen md:mt-16 mt-8">
        <div className="grid lg:grid-cols-5 md:grid-cols-4 grid-cols-1 gap-6">

          <div className="hidden lg:grid col-span-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
            <div className="lg:col-span-3 md:col-span-2 bg-white rounded-lg p-4 shadow-sm">
              <Skeleton className="bg-slate-200 aspect-square w-full rounded-lg mb-4" />
              <div className="flex gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="bg-slate-200 w-16 h-16 rounded" />
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-3 w-full space-y-4">
            <Skeleton className="bg-slate-200 h-10 w-3/4" />

            <div className="flex gap-4 items-center">
              <Skeleton className="bg-slate-200 h-6 w-24" />
              <Skeleton className="bg-slate-200 h-6 w-20" />
            </div>

            <div className="space-y-3">
              <Skeleton className="bg-slate-200 h-5 w-40" />
              <Skeleton className="bg-slate-200 h-4 w-full" />
              <Skeleton className="bg-slate-200 h-4 w-5/6" />
              <Skeleton className="bg-slate-200 h-4 w-4/6" />
            </div>

            <div className="space-y-2">
              <Skeleton className="bg-slate-200 h-5 w-32" />
              <Skeleton className="bg-slate-200 h-4 w-1/2" />
            </div>

            <div className="space-y-4">
              <Skeleton className="bg-slate-200 h-5 w-32" />
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="bg-slate-200 h-4 w-40" />
                  <Skeleton className="bg-slate-200 h-4 w-3/4" />
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-1 col-span-3 border border-slate-300 p-4 rounded-lg h-fit space-y-4">
            <Skeleton className="bg-slate-200 h-6 w-40" />

            <div className="flex gap-3 items-center">
              <Skeleton className="bg-slate-200 w-12 h-12 rounded" />
              <div className="space-y-2 flex-1">
                <Skeleton className="bg-slate-200 h-4 w-3/4" />
                <Skeleton className="bg-slate-200 h-4 w-1/2" />
              </div>
            </div>

            <div className="space-y-2">
              <Skeleton className="bg-slate-200 h-4 w-24" />
              <div className="flex gap-2">
                <Skeleton className="bg-slate-200 h-10 w-10" />
                <Skeleton className="bg-slate-200 h-10 flex-1" />
                <Skeleton className="bg-slate-200 h-10 w-10" />
              </div>
            </div>

            <div className="space-y-2">
              <Skeleton className="bg-slate-200 h-4 w-24" />
              <Skeleton className="bg-slate-200 h-6 w-32" />
            </div>

            <Skeleton className="bg-slate-200 h-12 w-full" />
          </div>

        </div>
      </div>
    </div>
  );
}
