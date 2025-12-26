export default function LoadingList() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-lg border border-slate-300 p-4 animate-pulse"
        >
          <div className="-mx-4 mb-4">
            <div className="w-full aspect-[3/2] bg-slate-200 " />
          </div>
          <div className="h-5 w-3/4 bg-slate-200 rounded mb-2" />
          <div className="h-4 w-1/2 bg-slate-200 rounded" />
        </div>
      ))}
    </>
  )
}