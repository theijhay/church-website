import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name} (${site.tagline}) — our story, our mission and what we believe about the salvation of Jesus Christ.`,
};

const beliefs = [
  {
    title: "Salvation in Christ Alone",
    text: "Jesus Christ died and rose again so that whoever believes in Him receives forgiveness of sin and everlasting life. This is the heart of everything we preach.",
  },
  {
    title: "The God Who Answers Prayer",
    text: "We believe God still hears and answers prayer today. Our sanctuary exists as a place where testimonies of answered prayer are born.",
  },
  {
    title: "The Authority of Scripture",
    text: "The Bible is the inspired Word of God — our final authority for faith, doctrine and daily living.",
  },
  {
    title: "Mercy for All Nations",
    text: "God's mercy is global. We are called to carry the gospel beyond our walls — to our community, our nation and the ends of the earth.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-royal-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="animate-rise text-xs font-semibold tracking-[0.35em] text-gold-300 uppercase">
            About Us
          </p>
          <h1
            className="font-display animate-rise mt-4 max-w-3xl text-4xl font-bold sm:text-5xl"
            style={{ animationDelay: "0.15s" }}
          >
            The {site.tagline}
          </h1>
          <p
            className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-royal-100"
            style={{ animationDelay: "0.3s" }}
          >
            {site.mission}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
        <h2 className="font-display text-3xl font-bold text-royal-900">Our Story</h2>
        <div className="mt-6 space-y-4 leading-relaxed text-royal-800">
          <p>
            {site.name} was founded by {site.founder.name} with a clear,
            unshakable conviction: that the salvation of Jesus Christ is the
            greatest need of every human heart, and that God delights to answer
            the prayers of His people.
          </p>
          <p>
            From our sanctuary at {site.address.line1}, {site.address.line2},{" "}
            {site.address.city}, the ministry gathers people from every walk of
            life to hear the Word of God, to pray, and to encounter His mercy.
            What began as a burden for souls has become a growing family of
            believers with a global vision.
          </p>
          <p>
            We are called the <em>{site.tagline}</em> because we believe
            church should be a place where people arrive with burdens and
            leave with testimonies.
          </p>
        </div>
        </Reveal>
        <Reveal delay={150}>
          <Image
            src={site.founder.photo}
            alt={site.founder.name}
            width={715}
            height={715}
            className="w-full rounded-3xl object-cover shadow-md"
          />
        </Reveal>
      </section>

      <section className="bg-royal-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="font-display text-center text-3xl font-bold text-royal-900">
              What We Believe
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {beliefs.map((belief, i) => (
              <Reveal key={belief.title} delay={(i % 2) * 120}>
                <div className="h-full rounded-2xl border border-royal-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <h3 className="font-display text-xl font-semibold text-royal-900">
                    {belief.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-royal-700">{belief.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-royal-900">
            Come and See
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-royal-700">
            The best way to know us is to worship with us. Join us this week at
            the {site.tagline}.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-royal-900 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-royal-700 hover:shadow-md"
          >
            Plan Your Visit
          </Link>
        </Reveal>
      </section>
    </>
  );
}
