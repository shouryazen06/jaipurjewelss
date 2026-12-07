import { MapPin, ExternalLink } from 'lucide-react';

const LAT = 26.921103;
const LNG = 75.825157;
const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${LAT},${LNG}&z=17&output=embed`;
const MAPS_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${LAT},${LNG}`;

export function JaipurMap({ heightClass = 'h-[380px]', showHeader = true }) {
  return (
    <div className="w-full">
      {showHeader && (
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#31a3a3]">
              Visit Our Showroom
            </p>
            <h2 className="font-serif-heading mt-1 text-[26px] font-medium text-[#111111]">
              Find Us in Johari Bazar, Jaipur
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[#555555]">
              <MapPin className="h-3.5 w-3.5 text-[#31a3a3]" />
              <span>26°55&apos;16.0&quot;N 75°49&apos;30.6&quot;E • Jaipur – 302003, Rajasthan</span>
            </p>
          </div>
          <a
            href={MAPS_OPEN_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#111111] hover:border-[#31a3a3] hover:text-[#31a3a3]"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      <div className={`w-full overflow-hidden border border-neutral-200 bg-[#f5f5f5] ${heightClass}`}>
        <iframe
          title="Jaipur Jewels Location Map"
          src={MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
