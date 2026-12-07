import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  BROWSE_CATEGORIES,
  COLOR_SWATCHES,
  GEMSTONE_CATALOG,
  GEM_SHAPES,
  POPULAR_COLLECTIONS,
} from '../data/gems';
import { GemCard } from '../components/GemCard';
import { ShapeIcon } from '../components/ShapeIcon';
import { JaipurMap } from '../components/JaipurMap';

const HERO_SLIDES = [
  {
    id: 'moissanite',
    eyebrow: 'PRECISION CALIBRATED IN JAIPUR',
    title: 'FINE MOISSANITE',
    subtitle: 'D-Colorless VVS1 & Vibrant Lattice-Grown Hues',
    ctaLabel: 'Explore Moissanite',
    ctaTo: '/gemstones?category=Moissanite',
    image: 'images/hero-moissanite.jpg',
  },
  {
    id: 'cz',
    eyebrow: '5A MACHINE-CUT PERFECTION',
    title: 'CUBIC ZIRCONIA IN ALL COLORS',
    subtitle: 'From Pigeon-Blood Ruby to Paraiba Teal — Calibrated Wholesale Parcels',
    ctaLabel: 'View Color Spectrum',
    ctaTo: '/gemstones?category=Cubic+Zirconia',
    image: 'images/hero-cz.jpg',
  },
];

export function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedShape, setSelectedShape] = useState(GEM_SHAPES[0]);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[heroIndex];

  const filteredCollections =
    activeTab === 'All'
      ? GEMSTONE_CATALOG.slice(0, 8)
      : GEMSTONE_CATALOG.filter((g) => g.category === activeTab).slice(0, 8);

  return (
    <main>
      {/* 1. Minimalist Hero Slideshow */}
      <section className="relative h-[500px] w-full overflow-hidden bg-[#f4f4f2] sm:h-[580px] lg:h-[630px]">
        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="h-full w-full object-cover object-center transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />

        <div className="absolute inset-0 mx-auto flex max-w-7xl items-center px-6 sm:px-10">
          <div className="max-w-xl text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7ce0e0]">
              {currentSlide.eyebrow}
            </p>
            <div className="my-3 h-[1px] w-14 bg-[#31a3a3]" />
            <h1 className="font-editorial text-[40px] font-semibold leading-[1.08] tracking-[0.04em] sm:text-[56px]">
              {currentSlide.title}
            </h1>
            <p className="mt-4 text-[14px] font-light leading-relaxed text-neutral-100 sm:text-[15px]">
              {currentSlide.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={currentSlide.ctaTo}
                className="btn-tactile bg-[#111111] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#31a3a3]"
              >
                {currentSlide.ctaLabel}
              </Link>
              <Link
                to="/contact"
                className="btn-tactile border border-white/70 bg-white/10 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-xs hover:bg-white hover:text-[#111111]"
              >
                Wholesale Inquiry
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Controls */}
        <button
          type="button"
          onClick={() => setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          aria-label="Previous slide"
          className="btn-tactile absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#111111] shadow-sm hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
          className="btn-tactile absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#111111] shadow-sm hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setHeroIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                idx === heroIndex ? 'w-7 bg-[#31a3a3]' : 'w-2 bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Post-Fold Trust Marquee */}
      <div className="overflow-hidden bg-[#111111] py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-200">
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-10 pr-10">
              <span>Moissanite &amp; 5A Cubic Zirconia</span>
              <span className="text-[#31a3a3]">•</span>
              <span>All Commercial &amp; Fancy Colors</span>
              <span className="text-[#31a3a3]">•</span>
              <span>Direct Jaipur Manufacturer</span>
              <span className="text-[#31a3a3]">•</span>
              <span>Global Insured B2B Export</span>
              <span className="text-[#31a3a3]">•</span>
              <span>GRA &amp; IIGJ Certified</span>
              <span className="text-[#31a3a3]">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Browse by Category (8 uniform loose gemstone tiles) */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#31a3a3]">
              Loose Gemstones
            </p>
            <h2 className="font-serif-heading mt-1 text-[26px] font-medium text-[#111111]">
              Browse by Category
            </h2>
          </div>
          <Link
            to="/gemstones"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111] transition-colors hover:text-[#31a3a3]"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {BROWSE_CATEGORIES.map((cat) => (
            <Link key={cat.id} to={cat.to} className="group flex flex-col items-center text-center">
              <div className="aspect-square w-full overflow-hidden rounded-lg border border-neutral-200 bg-white p-2">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="gem-zoom-img h-full w-full object-contain"
                />
              </div>
              <span className="mt-2.5 text-[11.5px] font-medium text-[#111111] transition-colors group-hover:text-[#31a3a3]">
                {cat.title}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. The Prestige Collection (Balanced Framing — No Cut-Off Images) */}
      <section className="bg-[#fafafa] py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#31a3a3]">
              Calibrated Wholesale Parcels
            </p>
            <h2 className="font-serif-heading mt-1 text-[28px] font-medium text-[#111111]">
              The Prestige Collection
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Featured Left Card */}
            <Link
              to="/gemstones?category=Moissanite"
              className="group relative overflow-hidden border border-neutral-200 bg-white lg:col-span-6"
            >
              <div className="aspect-[4/3] w-full overflow-hidden lg:h-full">
                <img
                  src="images/hero-moissanite.jpg"
                  alt="Fine Moissanite Collection"
                  loading="lazy"
                  className="gem-zoom-img h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7ce0e0]">
                  VVS1 • Calibrated
                </p>
                <h3 className="font-serif-heading mt-1 text-[24px] font-medium">
                  Moissanite Solitaires &amp; Melee
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 border border-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors group-hover:bg-white group-hover:text-[#111111]">
                  Explore Moissanite <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>

            {/* Right 2x2 Balanced Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              {[
                {
                  title: '5A Colored CZ',
                  sub: 'All Spectrums',
                  image: 'images/hero-cz.jpg',
                  to: '/gemstones?category=Cubic+Zirconia',
                },
                {
                  title: '22-Color Spectrum',
                  sub: 'Complete Shade Card',
                  image: 'images/moissanite-22-colors.jpg',
                  to: '/about',
                },
                {
                  title: 'Pink Parcels',
                  sub: 'Calibrated Melee',
                  image: 'images/pink-parcel-real.jpg',
                  to: '/gemstones?color=Blush+Pink',
                },
                {
                  title: 'Paraiba & Ruby',
                  sub: 'Precision Faceted',
                  image: 'images/hero-moissanite.jpg',
                  to: '/gemstones?color=Ruby+Red',
                },
              ].map((card) => (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group relative overflow-hidden border border-neutral-200 bg-white"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="gem-zoom-img h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[#7ce0e0]">
                      {card.sub}
                    </p>
                    <h3 className="mt-0.5 text-[14px] font-semibold uppercase tracking-[0.06em]">
                      {card.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Popular Loose Gemstone Collections */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif-heading text-[26px] font-medium text-[#111111]">
              Popular Loose Stone Parcels
            </h2>
            <p className="mt-1 text-[13px] text-[#666666]">
              High-demand calibrated Moissanite and Cubic Zirconia.
            </p>
          </div>
          <Link
            to="/gemstones"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111] transition-colors hover:text-[#31a3a3]"
          >
            View All Gemstones <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {POPULAR_COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              to={`/gemstones?category=${encodeURIComponent(col.category)}&color=${encodeURIComponent(col.color)}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-square w-full overflow-hidden border border-neutral-100 bg-white">
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className={`h-full w-full object-contain p-3 ${
                    col.altImage
                      ? 'transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:opacity-0'
                      : ''
                  }`}
                />
                {col.altImage && (
                  <img
                    src={col.altImage}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full bg-white object-contain p-3 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:opacity-100"
                  />
                )}
              </div>
              <h3 className="mt-3 text-[12px] font-medium uppercase tracking-[0.04em] text-[#111111] transition-colors group-hover:text-[#31a3a3]">
                {col.title}
              </h3>
              <p className="mt-0.5 text-[11px] text-[#777777]">{col.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Wholesale Direct Accent Banner */}
      <section className="bg-[#31a3a3] px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <p className="font-editorial text-[26px] italic tracking-[0.02em] sm:text-[32px]">
              Wholesale Direct from Jaipur
            </p>
          </div>
          <a
            href="https://wa.me/919950997847"
            target="_blank"
            rel="noreferrer"
            className="btn-tactile inline-flex shrink-0 items-center gap-2 bg-[#111111] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[#111111]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>
      </section>

      {/* 7. Interactive Shape & Cut Selector */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#31a3a3]">
              Calibrated Cuts
            </p>
            <h2 className="font-serif-heading mt-1.5 text-[28px] font-medium text-[#111111]">
              Discover Precision Shapes
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {GEM_SHAPES.map((shape) => {
                const active = selectedShape.id === shape.id;
                return (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => setSelectedShape(shape)}
                    className={`btn-tactile flex cursor-pointer flex-col items-center justify-center border px-3 py-4 text-center ${
                      active
                        ? 'border-[#31a3a3] bg-[#31a3a3]/5 text-[#111111]'
                        : 'border-neutral-200 bg-white text-[#555555] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                  >
                    <ShapeIcon
                      shape={shape.id}
                      className={`h-7 w-7 ${active ? 'text-[#31a3a3]' : 'text-[#444444]'}`}
                    />
                    <span className="mt-2 text-[11px] font-medium uppercase tracking-[0.06em]">
                      {shape.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-col items-center border border-neutral-200 bg-[#fafafa] p-8 text-center">
              <div className="relative flex h-52 w-52 items-center justify-center bg-white p-4 shadow-2xs">
                <img
                  key={selectedShape.id}
                  src={selectedShape.preview}
                  alt={`${selectedShape.label} cut preview`}
                  className="h-full w-full object-contain"
                />
                <span className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-[#31a3a3] shadow-2xs">
                  <ShapeIcon shape={selectedShape.id} className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#31a3a3]">
                {selectedShape.facets}
              </p>
              <h3 className="font-serif-heading mt-1 text-[20px] font-medium text-[#111111]">
                {selectedShape.label} Cut Parcels
              </h3>
              <Link
                to={`/gemstones?shape=${encodeURIComponent(selectedShape.id)}`}
                className="btn-tactile mt-5 inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#31a3a3]"
              >
                Explore All {selectedShape.label} Cuts
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Our Exquisite Collections (Tabbed Showcase) */}
      <section className="border-t border-neutral-100 bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="font-serif-heading text-[28px] font-medium text-[#111111]">
              Our Exquisite Collections
            </h2>

            <div className="mt-5 inline-flex flex-wrap justify-center border-b border-neutral-200">
              {['All', 'Moissanite', 'Cubic Zirconia'].map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`cursor-pointer border-b-2 px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] transition-colors ${
                      isActive
                        ? 'border-[#31a3a3] text-[#111111]'
                        : 'border-transparent text-[#666666] hover:text-[#111111]'
                    }`}
                  >
                    {tab === 'All' ? 'All Gemstones' : tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCollections.map((gem) => (
              <GemCard key={gem.id} gem={gem} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/gemstones"
              className="btn-tactile inline-block bg-[#111111] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#31a3a3]"
            >
              View Full Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* 9. 4-Pillar Value Strip (Caratbazaar style) */}
      <section className="border-y border-neutral-200 bg-[#fafafa] py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: 'GRA & IIGJ Certified', desc: 'Authentic Moissanite grading' },
            { icon: Award, title: '5A Machine Cut', desc: 'Precision calibrated cuts' },
            { icon: CheckCircle2, title: 'All Colors Stocked', desc: 'Uniform shade matching' },
            { icon: Globe2, title: 'Global Dispatch', desc: 'Insured worldwide shipping' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#31a3a3]" />
                <div>
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#666666]">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. Color Spectrum Strip */}
      <section className="border-b border-neutral-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#31a3a3]">
            Complete Color Inventory
          </p>
          <h2 className="font-serif-heading mt-1.5 text-[24px] font-medium text-[#111111]">
            Explore by Gemstone Color
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            {COLOR_SWATCHES.map((swatch) => (
              <Link
                key={swatch.name}
                to={`/gemstones?color=${encodeURIComponent(swatch.name)}`}
                className="group flex flex-col items-center gap-2"
              >
                <span
                  className="btn-tactile h-10 w-10 rounded-full border shadow-xs transition-transform group-hover:scale-110"
                  style={{ backgroundColor: swatch.hex, borderColor: swatch.border }}
                />
                <span className="text-[11px] font-medium text-[#444444] transition-colors group-hover:text-[#31a3a3]">
                  {swatch.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Why Choose Moissanite? Forever Sparkle Showcase */}
      <section className="mx-auto max-w-7xl px-6 pt-16">
        <div className="grid grid-cols-1 items-center overflow-hidden border border-[#e5dfd5] bg-[#f6f1e9] lg:grid-cols-12">
          <div className="p-8 sm:p-12 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a7048]">
              Why Choose Moissanite?
            </p>
            <h2 className="font-editorial mt-2 text-[32px] font-semibold leading-tight text-[#111111]">
              Forever Sparkle. Unmatched Brilliance.
            </h2>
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
              alt="Why Moissanite — Jaipur Jewellers"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 12. About Jaipur Jewels (Real Storefront Photo) */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden bg-[#f5f5f5]">
            <img
              src="images/jaipur-storefront.jpg"
              alt="Jaipur Jewels storefront in Jaipur"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:pl-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#31a3a3]">
              About Jaipur Jewels
            </p>
            <h2 className="font-serif-heading mt-2 text-[28px] font-medium leading-tight text-[#111111]">
              Moissanite &amp; Cubic Zirconia Wholesale — Jaipur
            </h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#444444]">
              Direct wholesale supplier of GRA &amp; IIGJ certified Moissanite and 5A Cubic Zirconia in all colors, sizes, and shapes.
            </p>
            <p className="mt-2.5 text-[13px] font-medium text-[#111111]">
              Patwari Impex • GSTIN: 08AFJPG9906M1ZW
            </p>
            <Link
              to="/about"
              className="btn-tactile mt-6 inline-block bg-[#111111] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#31a3a3]"
            >
              About Us
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Jaipur Showroom Location Map */}
      <section className="border-t border-neutral-100 bg-[#fafafa] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <JaipurMap heightClass="h-[380px]" showHeader={true} />
        </div>
      </section>
    </main>
  );
}
