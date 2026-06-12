import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70dvh] flex-col justify-center py-16">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-5xl font-black text-[#f5f0e8]">Page not found</h1>
      <p className="mt-4 max-w-xl leading-8 text-[#b7b0a4]">
        This proof site has one homepage and five case pages. Use the proof links to get back to
        the valid routes.
      </p>
      <Link className="button-primary focus-ring mt-8 w-fit" href="/#proof">
        View proof cases
      </Link>
    </section>
  );
}
