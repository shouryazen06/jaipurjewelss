import { Link } from 'react-router-dom';

const COLOR_CARD_22 = [
  { num: 1, name: 'Sakura Pink', image: 'images/colors/01-sakura-pink.jpg', query: 'Blush Pink' },
  { num: 2, name: 'Pink Lotus', image: 'images/colors/02-pink-lotus.jpg', query: 'Blush Pink' },
  { num: 3, name: 'D-Pink Lotus', image: 'images/colors/03-d-pink-lotus.jpg', query: 'Ruby Red' },
  { num: 4, name: 'Magenta Allure', image: 'images/colors/04-magenta-allure.jpg', query: 'Ruby Red' },
  { num: 5, name: 'Light Yellow', image: 'images/colors/05-light-yellow.jpg', query: 'Canary Yellow' },
  { num: 6, name: 'Golden Imperial', image: 'images/colors/06-golden-imperial.jpg', query: 'Canary Yellow' },
  { num: 7, name: 'Mocha Coffee', image: 'images/colors/07-mocha-coffee.jpg', query: 'Champagne' },
  { num: 8, name: 'Aquamarine', image: 'images/colors/08-aquamarine.jpg', query: 'Paraiba Teal' },
  { num: 9, name: 'D-Aquamarine', image: 'images/colors/09-d-aquamarine.jpg', query: 'Paraiba Teal' },
  { num: 10, name: 'Swiss Blue', image: 'images/colors/10-swiss-blue.jpg', query: 'Paraiba Teal' },
  { num: 11, name: 'L-Sapphire Blue', image: 'images/colors/11-l-sapphire-blue.jpg', query: 'Royal Blue' },
  { num: 12, name: 'Sapphire Blue', image: 'images/colors/12-sapphire-blue.jpg', query: 'Royal Blue' },
  { num: 13, name: 'Peridot', image: 'images/colors/13-peridot.jpg', query: 'Emerald Green' },
  { num: 14, name: 'D-Peridot', image: 'images/colors/14-d-peridot.jpg', query: 'Emerald Green' },
  { num: 15, name: 'Green', image: 'images/colors/15-emerald-green.jpg', query: 'Emerald Green' },
  { num: 16, name: 'Morganite', image: 'images/colors/16-morganite.jpg', query: 'Champagne' },
  { num: 17, name: 'D-Morganite', image: 'images/colors/17-d-morganite.jpg', query: 'Champagne' },
  { num: 18, name: 'Garnet', image: 'images/colors/18-garnet.jpg', query: 'Ruby Red' },
  { num: 19, name: 'L-Royal Purple', image: 'images/colors/19-l-royal-purple.jpg', query: 'Amethyst Purple' },
  { num: 20, name: 'Royal Purple', image: 'images/colors/20-royal-purple.jpg', query: 'Amethyst Purple' },
  { num: 21, name: 'D-Royal Purple', image: 'images/colors/21-d-royal-purple.jpg', query: 'Amethyst Purple' },
  { num: 22, name: '"D" Color', image: 'images/colors/22-d-color.jpg', query: 'D-Colorless' },
];

export function AboutPage() {
  return (
    <main className="bg-white">
      {/* Minimal Header */}
      <section className="border-b border-neutral-200 bg-[#fafafa] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#31a3a3]">
            About Us
          </p>
          <h1 className="font-serif-heading mt-2 text-[32px] font-medium text-[#111111] sm:text-[40px]">
            Jaipur Jewels
          </h1>
          <p className="mt-2 max-w-xl text-[13.5px] text-[#555555]">
            Wholesale supplier of GRA &amp; IIGJ certified Moissanite and 5A Cubic Zirconia in all colors, calibrated in Jaipur.
          </p>
        </div>
      </section>

      {/* Real Storefront Photo & Core Facts */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden border border-neutral-200 bg-[#f5f5f5]">
              <img
                src="images/jaipur-storefront.jpg"
                alt="Jaipur Jewels storefront — Patwari Impex"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <h2 className="font-serif-heading text-[26px] font-medium text-[#111111]">
              Direct Wholesale Supply from Jaipur
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#444444]">
              Operating from Johari Bazar, Jaipur (Patwari Impex • GSTIN: 08AFJPG9906M1ZW), we supply jewelers, manufacturers, and exporters with calibrated Moissanite, 5A Cubic Zirconia, synthetic stones, nano gems, and beads.
            </p>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#444444]">
              Every parcel is sorted for size consistency, clean facets, and uniform color across all shapes from 0.8mm melee to 15mm solitaires.
            </p>
          </div>
        </div>
      </section>

      {/* Generated 22-Color Moissanite & CZ Color Card + Why Moissanite Showcase */}
      <section className="border-t border-neutral-200 bg-[#faf7f2] py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-6">
          <div className="border border-[#d5c3a3] bg-white p-6 shadow-xs sm:p-10">
            <div className="text-center">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="#b08d57"
                strokeWidth="1.2"
                className="mx-auto h-7 w-7"
              >
                <polygon points="16,3 29,12 16,29 3,12" />
                <line x1="3" y1="12" x2="29" y2="12" />
                <polyline points="10,12 16,3 22,12 16,29" />
              </svg>
              <h2 className="font-editorial mt-2 text-[26px] font-semibold tracking-[0.06em] text-[#5c4628] sm:text-[32px]">
                MOISSANITE &amp; CZ COLOR CARD
              </h2>
              <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#8a7048]">
                22 Signature Shades • Jaipur Jewels
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-6 lg:grid-cols-11">
              {COLOR_CARD_22.map((shade) => (
                <Link
                  key={shade.num}
                  to={`/gemstones?color=${encodeURIComponent(shade.query)}`}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="h-16 w-16 overflow-hidden rounded-full bg-white transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
                    <img
                      src={shade.image}
                      alt={shade.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="font-editorial mt-2 text-[12px] font-semibold text-[#5c4628]">
                    {shade.num}.
                  </span>
                  <span className="font-editorial text-[12.5px] leading-tight text-[#3b2f1e] group-hover:text-[#31a3a3]">
                    {shade.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Editorial "Why Moissanite?" Showcase */}
          <div className="grid grid-cols-1 items-center overflow-hidden border border-[#e5dfd5] bg-[#f6f1e9] lg:grid-cols-12">
            <div className="p-8 sm:p-12 lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a7048]">
                Why Choose Moissanite?
              </p>
              <h3 className="font-editorial mt-2 text-[32px] font-semibold leading-tight text-[#111111]">
                Forever Sparkle. Unmatched Brilliance.
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#444444]">
                Engineered for higher refractive brilliance than diamond, passing standard thermal testers while offering every fancy color in calibrated wholesale lots.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/gemstones?category=Moissanite"
                  className="btn-tactile bg-[#111111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#31a3a3]"
                >
                  Explore Moissanite
                </Link>
                <Link
                  to="/contact"
                  className="btn-tactile border border-[#111111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  Contact Wholesale Desk
                </Link>
              </div>
            </div>

            <div className="aspect-[4/3] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:h-full">
              <img
                src="images/hero-moissanite.jpg"
                alt="Why Moissanite — Jaipur Jewels"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
