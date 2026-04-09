import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-sand/10 px-5 py-14 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-chopa text-2xl font-semibold text-sand">Text. Order. Eat.</p>
          <p className="font-chopa text-lg text-amber">That’s it.</p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <Link
            href="#get-chopa"
            className="font-sans text-sm font-semibold text-sand underline decoration-amber/50 underline-offset-4 hover:text-amber"
          >
            Get Chopa for your restaurant
          </Link>
          <Link
            href="#how-customers-order"
            className="font-sans text-sm text-sand/70 underline decoration-sand/20 underline-offset-4 hover:text-sand"
          >
            How customers order
          </Link>
        </div>
      </div>
      <p className="mt-10 text-center font-sans text-xs text-sand/40">
        © {new Date().getFullYear()} Chopa · AiDA Systems
      </p>
    </footer>
  );
}
