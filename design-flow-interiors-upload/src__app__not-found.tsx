import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-28 text-center sm:py-40">
      <h1 className="display text-[3rem] sm:text-7xl">This room<br /><em>doesn&rsquo;t exist</em></h1>
      <p className="mx-auto mt-6 max-w-md text-lg text-walnut">The page you&rsquo;re looking for may have moved. Try the portfolio, or head back to the home page.</p>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn-dark">Go to the home page</Link>
        <Link href="/portfolio" className="btn-light">See our work</Link>
      </div>
    </section>
  );
}
