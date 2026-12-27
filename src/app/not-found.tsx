import SiteLayout from "./(site)/layout";

/** Неіснуюча адреса: текст у спільному layout сайту, з шапкою й футером. */
export default function NotFound() {
  return (
    <SiteLayout>
      <div className="flex min-h-first-screen flex-col items-center justify-center gap-4 px-6 text-center md:px-8">
        <h1 className="font-display text-display">404</h1>
        <p className="font-mono text-small">This page could not be found.</p>
      </div>
    </SiteLayout>
  );
}
