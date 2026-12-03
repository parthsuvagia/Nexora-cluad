import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-surface px-6 text-center">
      <div>
        <p className="font-display text-8xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 text-2xl font-bold">This page could not be found</h1>
        <p className="mt-2 text-muted">The page you are looking for may have moved or no longer exists.</p>
        <Link href="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-gradient-to-r from-accent to-primary px-6 font-semibold text-white shadow-glow">
          Back to home
        </Link>
      </div>
    </main>
  );
}
