import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit & Contact",
  description: `Visit ${site.name} at ${site.address.line1}, ${site.address.line2}, ${site.address.city}. Weekly activities, directions and contact details.`,
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`;

  return (
    <>
      <section className="bg-royal-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="animate-rise text-xs font-semibold tracking-[0.35em] text-gold-300 uppercase">
            Visit &amp; Contact
          </p>
          <h1
            className="font-display animate-rise mt-4 text-4xl font-bold sm:text-5xl"
            style={{ animationDelay: "0.15s" }}
          >
            We Would Love to See You
          </h1>
          <p
            className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-royal-100"
            style={{ animationDelay: "0.3s" }}
          >
            Join us at the {site.tagline} — or reach out and let us pray with
            you.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-royal-900">Our Address</h2>
          <address className="mt-4 leading-relaxed text-royal-800 not-italic">
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.city}, {site.address.country}
          </address>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full bg-royal-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-700"
          >
            Get Directions
          </a>

          <h2 className="font-display mt-10 text-2xl font-bold text-royal-900">
            Contact
          </h2>
          <ul className="mt-4 space-y-2 text-royal-800">
            <li>
              Phone:{" "}
              {site.phones.map((phone, i) => (
                <span key={phone.tel}>
                  {i > 0 && " · "}
                  <a
                    href={`tel:${phone.tel}`}
                    className="font-semibold text-royal-900 hover:text-gold-700"
                  >
                    {phone.display}
                  </a>
                </span>
              ))}
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-royal-900 hover:text-gold-700">
                {site.email}
              </a>
            </li>
            <li>
              Facebook:{" "}
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-royal-900 hover:text-gold-700"
              >
                {site.name}
              </a>
            </li>
          </ul>

          <h2 className="font-display mt-10 text-2xl font-bold text-royal-900">
            Weekly Activities
          </h2>
          <ul className="mt-4 space-y-3">
            {site.weekly.map((activity) => (
              <li key={activity.day} className="rounded-xl border border-royal-100 p-4">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">
                  {activity.day}
                </p>
                <p className="mt-1 font-semibold text-royal-900">{activity.name}</p>
              </li>
            ))}
          </ul>

          <h2 className="font-display mt-10 text-2xl font-bold text-royal-900">
            Monthly Vigils
          </h2>
          <ul className="mt-4 space-y-3">
            {site.monthly.map((vigil) => (
              <li key={vigil.name} className="rounded-xl bg-royal-900 p-4 text-white">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
                  {vigil.when}
                </p>
                <p className="mt-1 font-semibold">{vigil.name}</p>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-royal-600">
            Call us to confirm service times before your first visit — we
            can&apos;t wait to meet you.
          </p>
        </Reveal>

        <Reveal delay={150} className="min-h-[420px]">
          <div className="h-full overflow-hidden rounded-3xl border border-royal-100 shadow-sm">
            <iframe
              src={mapSrc}
              title={`Map to ${site.name}`}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </section>

      <section className="bg-gold-50">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-royal-900">
              Need Prayer?
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-royal-800">
              Whatever you are facing, you don&apos;t have to face it alone.
              Send us your prayer request and our team will stand with you in
              prayer.
            </p>
            <a
              href={`mailto:${site.email}?subject=Prayer%20Request`}
              className="mt-6 inline-block rounded-full bg-royal-900 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-royal-700 hover:shadow-md"
            >
              Send a Prayer Request
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
