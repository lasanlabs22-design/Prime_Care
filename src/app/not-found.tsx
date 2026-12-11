import Link from "next/link";
import { Mark } from "@/components/brand/Mark";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center pt-24">
      <div className="wrap text-center">
        <Mark className="mx-auto h-20 w-20" />
        <h1 className="mt-8 text-h2">This page isn&apos;t here.</h1>
        <p className="mt-4 text-muted">The page may have moved. Let&apos;s get you back to care.</p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
}
