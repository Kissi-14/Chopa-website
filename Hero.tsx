import Link from 'next/link';
import { ChopaLogo } from './ChopaLogo';
import { PhoneMockup } from './PhoneMockup';

export function Hero() {
  return (
    <section
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-24 sm:px-8"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(232,168,50,0.12),transparent)]"
        aria-hidden
      />
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
        <div className="mb-8">
          <ChopaLogo />
        </div>
        <h1
          id="hero-heading"
          className="font-chopa text-[clamp(2.5rem,8vw,4.5rem)] font-semibold leading-[1.05] tracking-tight text-sand"
        >
          Text. Order. Eat.
          <br />
          <span className="text-amber">That’s it.</span>
        </h1>
        <p className="mt-4 max-w-xl font-sans text-lg text-sand/80 sm:text-xl">
          More channels. More customers. One kitchen.
        </p>
        <div className="mt-10 w-full max-w-md">
          <PhoneMockup />
        </div>
        <div className="mt-12">
          <Link
            href="#get-chopa"
            className="inline-flex items-center justify-center rounded-full bg-terracotta px-8 py-4 text-base font-semibold text-sand shadow-lg shadow-terracotta/25 transition hover:bg-terracotta/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
          >
            Get Chopa for your restaurant
          </Link>
        </div>
      </div>
    </section>
  );
}
