export function LeadForm() {
  return (
    <section
      id="lead-form"
      className="border-t border-sand/10 px-5 py-20 sm:px-8"
      aria-labelledby="lead-heading"
    >
      <div className="mx-auto max-w-lg">
        <h2 id="lead-heading" className="font-chopa text-center text-2xl font-semibold text-sand">
          Get on the list
        </h2>
        <p className="mt-2 text-center font-sans text-sm text-sand/60">
          We’ll connect this to our backend soon. For now, drop your details — we’ll reach out.
        </p>
        <form
          className="mt-8 space-y-4"
          action="#"
          method="post"
          data-chopa-form="restaurant-lead"
        >
          <div>
            <label htmlFor="restaurant-name" className="sr-only">
              Restaurant name
            </label>
            <input
              id="restaurant-name"
              name="restaurant_name"
              type="text"
              required
              placeholder="Restaurant name"
              autoComplete="organization"
              className="w-full rounded-xl border border-sand/15 bg-sand/5 px-4 py-3 font-sans text-sand placeholder:text-sand/40 focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="Your email"
              autoComplete="email"
              className="w-full rounded-xl border border-sand/15 bg-sand/5 px-4 py-3 font-sans text-sand placeholder:text-sand/40 focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className="sr-only">
              Phone (Ghana)
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              placeholder="Phone (e.g. +233…)"
              autoComplete="tel"
              className="w-full rounded-xl border border-sand/15 bg-sand/5 px-4 py-3 font-sans text-sand placeholder:text-sand/40 focus:border-amber focus:outline-none focus:ring-1 focus:ring-amber"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-terracotta py-4 font-sans font-semibold text-sand transition hover:bg-terracotta/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
          >
            Get Chopa for your restaurant
          </button>
        </form>
      </div>
    </section>
  );
}
