import { CookCharacter } from './CookCharacter';

const channels = [
  {
    title: 'QR Code',
    benefit: 'Scan once — menu opens, no app store drama.',
    pose: 'cooking' as const,
  },
  {
    title: 'SMS',
    benefit: 'Text like you text your cousin. Orders land in the kitchen.',
    pose: 'texting' as const,
  },
  {
    title: 'USSD',
    benefit: 'Feature phone? No data? Still ordering. Still paying MoMo.',
    pose: 'celebrating' as const,
  },
];

export function ChannelsSection() {
  return (
    <section className="border-t border-sand/10 px-5 py-20 sm:px-8" aria-labelledby="channels-heading">
      <div className="mx-auto max-w-6xl">
        <h2
          id="channels-heading"
          className="font-chopa text-center text-3xl font-semibold text-sand sm:text-4xl"
        >
          Any phone. Any network. Any customer.
        </h2>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {channels.map((c) => (
            <article
              key={c.title}
              className="flex flex-col items-center rounded-2xl border border-sand/10 bg-sand/[0.04] p-8 text-center transition hover:border-amber/30"
            >
              <div className="mb-6 flex h-36 items-end justify-center">
                <CookCharacter pose={c.pose} />
              </div>
              <h3 className="font-chopa text-xl font-semibold text-amber">{c.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-sand/75">{c.benefit}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
