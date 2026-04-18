function DetailNoteSkeleton() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-8">
      <div className="skeleton h-4 w-20 rounded mb-8"></div>
      <div className="skeleton h-10 w-3/4 rounded mb-3"></div>
      <div className="skeleton h-4 w-1/3 rounded mb-8"></div>

      <div className="space-y-3">
        <div className="skeleton h-4 w-full rounded"></div>
        <div className="skeleton h-4 w-11/12 rounded"></div>
        <div className="skeleton h-4 w-10/12 rounded"></div>
        <div className="skeleton h-4 w-9/12 rounded"></div>
      </div>
    </main>
  );
}

export default DetailNoteSkeleton;