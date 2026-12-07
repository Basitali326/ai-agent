export default function DashboardLoading() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="h-40 animate-pulse rounded-xl bg-stone-200" />
      <div className="h-[32rem] animate-pulse rounded-xl bg-stone-200" />
    </div>
  );
}
