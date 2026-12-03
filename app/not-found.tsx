import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page center-page">
      <p className="eyebrow">404</p>
      <h1 className="display-sm">This stone has left the vault.</h1>
      <Link href="/collection" className="btn btn-ghost">See what remains</Link>
    </div>
  );
}
