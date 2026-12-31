import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[60vh] content-center justify-items-start py-20">
      <h1>We can’t find that page.</h1>
      <p className="lede mt-5">The address may be mistyped, or the page may not be published yet.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-primary">Go to the homepage</Link><Link href="/site-map/" className="btn btn-outline">See all pages</Link></div>
    </div>
  );
}
