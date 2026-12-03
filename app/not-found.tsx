import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <div className="empty-state">
        <h1>Recipe not found</h1>
        <p>Sorry, we could not find the page or recipe you were looking for.</p>
        <Link href="/" className="btn">
          Back to all recipes
        </Link>
      </div>
    </main>
  );
}
