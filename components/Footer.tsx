import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-royal-950 text-royal-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.mission}</p>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-gold-300">About Us</Link></li>
            <li><Link href="/founder" className="hover:text-gold-300">Our Founder</Link></li>
            <li><Link href="/contact" className="hover:text-gold-300">Visit & Contact</Link></li>
            <li>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">
                Follow us on Facebook
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-white">Find Us</h3>
          <address className="mt-4 text-sm not-italic leading-relaxed">
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.city}, {site.address.country}
          </address>
          <p className="mt-3 text-sm">
            {site.phones.map((phone) => (
              <span key={phone.tel}>
                <a href={`tel:${phone.tel}`} className="hover:text-gold-300">
                  {phone.display}
                </a>
                <br />
              </span>
            ))}
            <a href={`mailto:${site.email}`} className="hover:text-gold-300">
              {site.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-royal-800">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-royal-400 sm:px-6">
          © {new Date().getFullYear()} {site.name} ({site.tagline}). All rights reserved.
        </p>
      </div>
    </footer>
  );
}
