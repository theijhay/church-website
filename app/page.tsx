import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-royal-950 text-white">
        <div
          className="animate-drift pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #4a63a8 0, transparent 45%), radial-gradient(circle at 80% 70%, #c9982a 0, transparent 40%)",
          }}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 md:py-28">
          <div className="animate-float">
            <Image
              src={site.logo}
              alt={`${site.name} crest`}
              width={190}
              height={195}
              priority
              className="animate-rise h-40 w-auto sm:h-48"
            />
          </div>
          <p
            className="animate-rise mt-6 text-xs font-semibold tracking-[0.35em] text-gold-300 uppercase"
            style={{ animationDelay: "0.15s" }}
          >
            {site.tagline}
          </p>
          <h1
            className="font-display animate-rise mt-4 max-w-3xl text-4xl leading-tight font-bold sm:text-5xl md:text-6xl"
            style={{ animationDelay: "0.3s" }}
          >
            Merciful Global Prayer Ministry
          </h1>
          <p
            className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-royal-100"
            style={{ animationDelay: "0.45s" }}
          >
            A house of prayer for all nations, proclaiming the saving grace of
            Jesus Christ. Whoever you are, wherever you are from — there is
            mercy, salvation and an answer for you here.
          </p>
          <div
            className="animate-rise mt-10 flex flex-wrap justify-center gap-4"
            style={{ animationDelay: "0.6s" }}
          >
            <Link
              href="/contact"
              className="rounded-full bg-gold-500 px-8 py-3.5 text-sm font-semibold text-royal-950 transition-all hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-lg"
            >
              Plan a Visit
            </Link>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-royal-400 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-gold-300 hover:text-gold-300"
            >
              Follow on Facebook
            </a>
          </div>
        </div>
      </section>

      {/* Salvation message */}
      <section className="bg-gold-50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <Reveal>
            <p className="font-display text-2xl leading-relaxed text-royal-900 italic sm:text-3xl">
              “For God so loved the world, that he gave his only begotten Son,
              that whosoever believeth in him should not perish, but have
              everlasting life.”
            </p>
            <p className="mt-4 text-sm font-semibold tracking-[0.25em] text-gold-700 uppercase">
              John 3:16
            </p>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-royal-800">
              Our message is simple and unchanging: salvation through Jesus
              Christ. Every service, every prayer meeting and every outreach
              exists to lead people to the Saviour and to the God who answers
              prayer.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Weekly schedule */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold text-royal-900 sm:text-4xl">
            Worship With Us
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-royal-700">
            Something is happening at the {site.tagline} almost every day of
            the week. Come as you are — you are welcome.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.weekly.map((activity, i) => (
            <Reveal key={activity.day} delay={(i % 3) * 100}>
              <div className="h-full rounded-2xl border border-royal-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                <p className="text-xs font-semibold tracking-[0.25em] text-gold-600 uppercase">
                  {activity.day}
                </p>
                <h3 className="font-display mt-3 text-xl font-semibold text-royal-900">
                  {activity.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-royal-600">
                  {activity.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Monthly vigils */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {site.monthly.map((vigil, i) => (
            <Reveal key={vigil.name} delay={i * 120}>
              <div className="h-full rounded-2xl bg-royal-900 p-8 text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <p className="text-xs font-semibold tracking-[0.25em] text-gold-300 uppercase">
                  {vigil.when}
                </p>
                <h3 className="font-display mt-3 text-2xl font-semibold">
                  {vigil.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-royal-100">
                  {vigil.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-sm text-royal-600">
            For service times, call{" "}
            <a
              href={`tel:${site.phones[0].tel}`}
              className="font-semibold text-royal-900 hover:text-gold-700"
            >
              {site.phones[0].display}
            </a>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-semibold text-royal-900 hover:text-gold-700"
            >
              reach out to us
            </Link>
            .
          </p>
        </Reveal>
      </section>

      {/* Life at the sanctuary */}
      <section className="bg-royal-950 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Life at the Sanctuary
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-royal-200">
              Worship, the Word and a family of believers — moments from
              Merciful Global Prayer Ministry.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                src: site.photos.ministration,
                alt: "Ministration during a service",
                position: "object-top",
              },
              {
                src: site.photos.youth,
                alt: "MGPM Youth Church Sunday service",
                position: "object-center",
              },
              {
                src: site.photos.congregation,
                alt: "Members of the congregation",
                position: "object-center",
              },
            ].map((photo, i) => (
              <Reveal key={photo.src} delay={i * 120}>
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={1067}
                    className={`h-72 w-full object-cover ${photo.position} transition-transform duration-700 hover:scale-105`}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About + Founder preview */}
      <section className="bg-royal-50">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-royal-900 sm:text-4xl">
              A Global Family Built on Prayer
            </h2>
            <p className="mt-5 leading-relaxed text-royal-800">
              {site.name} was raised as a sanctuary where broken people meet a
              merciful God. From our home in {site.address.city},{" "}
              {site.address.country}, we carry one burden — that men and women
              everywhere would be saved through Jesus Christ and discover the
              God who hears and answers prayer.
            </p>
            <p className="mt-4 leading-relaxed text-royal-800">
              Under the leadership of {site.founder.name}, the ministry is
              committed to the Word of God, prevailing prayer and the winning
              of souls to the ends of the earth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="rounded-full bg-royal-900 px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-royal-700 hover:shadow-md"
              >
                Our Story
              </Link>
              <Link
                href="/founder"
                className="rounded-full border border-royal-300 px-7 py-3 text-sm font-semibold text-royal-900 transition-all hover:-translate-y-0.5 hover:border-gold-500 hover:text-gold-700"
              >
                Meet Our Founder
              </Link>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="overflow-hidden rounded-3xl bg-royal-900 text-white shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
              <div className="overflow-hidden">
                <Image
                  src={site.founder.photo}
                  alt={site.founder.name}
                  width={715}
                  height={715}
                  className="w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="p-8">
                <p className="text-xs font-semibold tracking-[0.3em] text-gold-300 uppercase">
                  {site.founder.title}
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold">
                  {site.founder.name}
                </h3>
                <Link
                  href="/founder"
                  className="mt-4 inline-block text-sm font-semibold text-gold-300 hover:text-gold-200"
                >
                  Read his story →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="rounded-3xl bg-gold-500 px-8 py-14 text-center text-royal-950 sm:px-14">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              There Is a Seat for You
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed">
              Visit us at {site.address.line1}, {site.address.line2},{" "}
              {site.address.city}. Bring your family, bring your burdens — and
              meet the God who answers prayer.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-royal-950 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-royal-800 hover:shadow-lg"
            >
              Get Directions
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
