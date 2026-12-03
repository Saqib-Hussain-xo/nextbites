"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <div className="empty-state">
        <h1>Something went wrong</h1>
        <p>{error.message || "An unexpected error occurred while loading NextBites."}</p>
        <button type="button" onClick={() => reset()} className="btn">
          Try again
        </button>
      </div>
    </main>
  );
}
