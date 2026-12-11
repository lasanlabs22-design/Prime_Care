import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center py-20">
      <div className="wrap text-center">
        <LogoMark className="mx-auto h-24 w-auto" />
        <h1 className="mt-8 text-h2">Page not found</h1>
        <p className="mt-3 text-muted">The page may have moved. Let us get you back to care.</p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
}
