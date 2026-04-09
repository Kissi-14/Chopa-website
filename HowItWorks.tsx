import { CookCharacter } from './CookCharacter';

const customerSteps = [
  { title: 'Text or scan', body: 'You ping Chopa — QR, SMS, or USSD. No app. No stress.' },
  { title: 'Pick & pay', body: 'Choose your plate. MoMo handles the money. Clean.' },
  { title: 'Eat', body: 'Confirmation hits your phone. Kitchen’s already on it.' },
];

const restaurantSteps = [
  { title: 'We set you up', body: 'Your menu, your rules, your MoMo — we wire it once.' },
  { title: 'Orders flow in', body: 'One dashboard. All channels. You just cook.' },
  { title: 'You grow', body: 'More reach, same crew. That’s the whole point.' },
];

function StepColumn({
  title,
  steps,
}: {
  title: string;
  steps: { title: string; body: string }[];
}) {
  const poses: Array<'cooking' | 'texting' | 'celebrating'> = ['texting', 'cooking', 'celebrating'];
  return (
    <div>
      <h3 className="font-chopa text-xl font-semibold text-amber sm:text-2xl">{title}</h3>
      <ol className="mt-8 space-y-10">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <div className="flex shrink-0 flex-col items-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/80 font-sans text-sm font-bold text-sand">
                {i + 1}
              </span>
              {i < steps.length - 1 && (
                <span className="mt-2 h-full min-h-[2rem] w-px bg-sand/15" aria-hidden />
              )}
            </div>
            <div className="flex flex-1 gap-4 pb-2">
              <div className="hidden shrink-0 sm:block">
                <CookCharacter pose={poses[i]!} className="max-h-[100px]" />
              </div>
              <div>
                <p className="font-chopa text-lg font-medium text-sand">{s.title}</p>
                <p className="mt-1 font-sans text-sm leading-relaxed text-sand/70">{s.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section className="border-t border-sand/10 px-5 py-20 sm:px-8" aria-labelledby="how-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="how-heading" className="font-chopa text-center text-3xl font-semibold text-sand sm:text-4xl">
          How it works
        </h2>
        <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div id="how-customers-order" className="scroll-mt-24">
            <StepColumn title="For customers" steps={customerSteps} />
          </div>
          <StepColumn title="For your restaurant" steps={restaurantSteps} />
        </div>
      </div>
    </section>
  );
}
