export default function Loading() {
  return (
    <div className="container-page py-12">
      <div className="h-3 w-32 animate-pulse rounded-full bg-black/10" />
      <div className="mt-4 h-10 w-2/3 max-w-xl animate-pulse rounded-xl bg-black/10" />
      <div className="mt-3 h-3 w-full max-w-2xl animate-pulse rounded-full bg-black/5" />
      <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="rounded-3xl border border-black/5 bg-white p-3">
            <div className="aspect-[3/4] animate-pulse rounded-2xl bg-black/5" />
            <div className="mt-4 h-3 w-20 animate-pulse rounded-full bg-black/10" />
            <div className="mt-2 h-5 w-3/4 animate-pulse rounded-full bg-black/10" />
            <div className="mt-2 h-3 w-full animate-pulse rounded-full bg-black/5" />
            <div className="mt-5 h-9 w-full animate-pulse rounded-full bg-black/10" />
          </div>
        ))}
      </div>
    </div>
  );
}
