import Link from 'next/link';

export function ForRestaurants() {
  return (
    <section
      id="get-chopa"
      className="border-t border-sand/10 px-5 py-20 sm:px-8"
      aria-labelledby="restaurants-heading"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="restaurants-heading" className="font-chopa text-3xl font-semibold text-sand sm:text-4xl">
          Give your restaurant more doors
        </h2>
        <p className="mt-6 font-sans text-lg leading-relaxed text-sand/80">
          Walk-ins are one door. Chopa opens the rest — SMS, USSD, QR — so whoever is hungry can reach you,
          pay you direct on MoMo, and you still run one kitchen. No extra chaos. Just more plates going out.
        </p>
        <div className="mt-10">
          <Link
            href="#lead-form"
            className="inline-flex rounded-full bg-amber px-8 py-4 text-base font-semibold text-earth transition hover:bg-amber/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand"
          >
            Get Chopa for your restaurant
          </Link>
        </div>
      </div>
    </section>
  );
}
