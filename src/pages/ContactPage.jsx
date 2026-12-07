import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { JaipurMap } from '../components/JaipurMap';

export function ContactPage() {
  return (
    <main className="bg-white">
      {/* Minimal Header */}
      <section className="border-b border-neutral-200 bg-[#fafafa] px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#31a3a3]">
            Contact
          </p>
          <h1 className="font-serif-heading mt-1.5 text-[32px] font-medium text-[#111111]">
            Contact Jaipur Jewellers
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Real Storefront Photo + Address, Phone & Single WhatsApp Button */}
          <div className="space-y-6 lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden border border-neutral-200 bg-[#f5f5f5]">
              <img
                src="images/jaipur-storefront.jpg"
                alt="Jaipur Jewellers storefront"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="border border-neutral-200 bg-[#fafafa] p-6">
              <h2 className="font-serif-heading text-[20px] font-medium text-[#111111]">
                Jaipur Jewellers
              </h2>

              <ul className="mt-4 space-y-3.5 text-[13.5px] text-[#444444]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#31a3a3]" />
                  <span>1258 Khow Walo Ka Chowk, Gopal Ji Ka Rasta, Jaipur</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#31a3a3]" />
                  <span>+91 99509 97847</span>
                </li>
              </ul>

              <a
                href="https://wa.me/919950997847"
                target="_blank"
                rel="noreferrer"
                className="btn-tactile mt-6 flex w-full items-center justify-center gap-2 bg-[#111111] py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#31a3a3]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Jaipur Location Map */}
          <div className="lg:col-span-7">
            <JaipurMap heightClass="h-[520px]" showHeader={true} />
          </div>
        </div>
      </section>
    </main>
  );
}
