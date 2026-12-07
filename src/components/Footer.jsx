import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#111111] text-neutral-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Column 1: About Jaipur Jewels */}
        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white">
            About Jaipur Jewels
          </h3>
          <p className="mt-4 text-[12px] leading-relaxed text-neutral-400">
            Jaipur-based manufacturer and global B2B supplier of calibrated Moissanite and 5A Cubic Zirconia in every commercial and fancy color.
          </p>
          <ul className="mt-4 space-y-2 text-[12px]">
            <li>
              <Link to="/about" className="transition-colors hover:text-[#31a3a3]">
                Our Heritage &amp; Story
              </Link>
            </li>
            <li>
              <Link to="/about#certifications" className="transition-colors hover:text-[#31a3a3]">
                Quality &amp; Calibration
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2: Gemstone Catalog */}
        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white">
            Gemstones
          </h3>
          <ul className="mt-4 space-y-2.5 text-[12px]">
            <li>
              <Link to="/gemstones?category=Moissanite" className="transition-colors hover:text-[#31a3a3]">
                Moissanite Collection
              </Link>
            </li>
            <li>
              <Link to="/gemstones?category=Cubic+Zirconia" className="transition-colors hover:text-[#31a3a3]">
                Cubic Zirconia (All Colors)
              </Link>
            </li>
            <li>
              <Link to="/gemstones?shape=Round" className="transition-colors hover:text-[#31a3a3]">
                Round Brilliant Melee
              </Link>
            </li>
            <li>
              <Link to="/gemstones?shape=Emerald" className="transition-colors hover:text-[#31a3a3]">
                Fancy &amp; Step-Cut Parcels
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Buyer Resources */}
        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white">
            Customer Service
          </h3>
          <ul className="mt-4 space-y-2.5 text-[12px]">
            <li>
              <Link to="/contact" className="transition-colors hover:text-[#31a3a3]">
                Custom Millimeter Cutting
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition-colors hover:text-[#31a3a3]">
                Global Insured Shipping
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Us */}
        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-[12px] text-neutral-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#31a3a3]" />
              <span>1258 Khow Walo Ka Chowk, Gopal Ji Ka Rasta, Jaipur</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#31a3a3]" />
              <span>+91 99509 97847</span>
            </li>
          </ul>

          <div className="mt-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-white">
              Stay Connected
            </p>
            <div className="mt-3 flex items-center gap-3">
              <a
                href="https://wa.me/919950997847"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="btn-tactile flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 text-neutral-300 hover:border-[#31a3a3] hover:text-[#31a3a3]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 px-6 py-5 text-center text-[11px] tracking-[0.04em] text-neutral-500">
        © {new Date().getFullYear()} JAIPUR JEWELS. All Rights Reserved.
      </div>
    </footer>
  );
}
