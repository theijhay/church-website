import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Founder",
  description: `${site.founder.name}, ${site.founder.title} of ${site.name} (${site.tagline}).`,
};

export default function FounderPage() {
  return (
    <>
      <section className="bg-royal-950 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.5fr]">
          <Image
            src={site.founder.photo}
            alt={site.founder.name}
            width={715}
            height={715}
            priority
            className="animate-rise w-full rounded-3xl object-cover shadow-lg"
          />

          <div>
            <p
              className="animate-rise text-xs font-semibold tracking-[0.35em] text-gold-300 uppercase"
              style={{ animationDelay: "0.15s" }}
            >
              {site.founder.title}
            </p>
            <h1
              className="font-display animate-rise mt-4 text-4xl font-bold sm:text-5xl"
              style={{ animationDelay: "0.25s" }}
            >
              {site.founder.name}
            </h1>
            <div
              className="animate-rise mt-6 space-y-4 leading-relaxed text-royal-100"
              style={{ animationDelay: "0.4s" }}
            >
              <p>
                {site.founder.name} is the founder and presiding bishop of{" "}
                {site.name}, known as the {site.tagline}. His life is shaped by
                one divine calling: to bring people to salvation in Jesus
                Christ.
              </p>
              <p>
                Called by God as a pastor, he carries a burden for the lost —
                the conviction that no one is beyond the reach of the Saviour,
                and that every soul matters to God. That calling gave birth to
                Merciful Global Prayer Ministry: a sanctuary where sinners find
                mercy, the broken find healing, and God&apos;s people learn to
                pray until answers come.
              </p>
              <p>
                Week after week he leads the church in the Word, in counseling,
                in prayer and in the training of workers — raising a people who
                know their God and carry the good news of salvation to their
                families, their city and the nations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gold-50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <Reveal>
            <p className="font-display text-2xl leading-relaxed text-royal-900 italic">
              “The effectual fervent prayer of a righteous man availeth much.”
            </p>
            <p className="mt-4 text-sm font-semibold tracking-[0.25em] text-gold-700 uppercase">
              James 5:16
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-royal-900">
            Worship With Us This Week
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-royal-700">
            Experience the ministry first-hand at the {site.tagline} in{" "}
            {site.address.city}.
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
