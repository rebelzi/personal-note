function NoteCardSkeleton() {
  return (
    <div className="border border-app rounded-xl p-4 bg-surface">
      <div className="skeleton h-4 w-2/3 rounded mb-3"></div>
      <div className="skeleton h-3 w-1/2 rounded mb-4"></div>
      <div className="skeleton h-3 w-full rounded mb-2"></div>
      <div className="skeleton h-3 w-11/12 rounded mb-2"></div>
      <div className="skeleton h-3 w-4/5 rounded"></div>
    </div>
  );
}

export default NoteCardSkeleton;