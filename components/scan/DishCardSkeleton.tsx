// Same overall height as a real DishCard so the layout does not jump when
// results arrive. Shown while Claude is processing.
export function DishCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-line bg-white p-4">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-4 w-32 rounded bg-line" />
          <div className="h-3 w-20 rounded bg-line" />
        </div>
        <div className="h-5 w-24 rounded-full bg-line" />
      </div>
      <div className="mt-4 h-9 w-28 rounded bg-line" />
      <div className="mt-4 h-2 w-full rounded-full bg-line" />
      <div className="mt-3 h-12 w-full rounded-lg bg-line" />
      <div className="mt-4 h-10 w-full rounded-xl bg-line" />
    </div>
  )
}
