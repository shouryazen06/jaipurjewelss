import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, MessageCircle } from 'lucide-react';
import { GEMSTONE_CATALOG } from '../data/gems';
import { useWishlist } from '../context/WishlistContext';
import { GemCard } from '../components/GemCard';

export function GemstoneDetailPage() {
  const { id } = useParams();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const gem = GEMSTONE_CATALOG.find((g) => g.id === id) || GEMSTONE_CATALOG[0];
  const [activeImage, setActiveImage] = useState(gem.image);
  const saved = isWishlisted(gem.id);

  useEffect(() => {
    setActiveImage(gem.image);
  }, [gem]);

  const related = GEMSTONE_CATALOG.filter(
    (g) => g.id !== gem.id && g.category === gem.category
  ).slice(0, 4);

  const whatsappText = encodeURIComponent(
    `Hello Jaipur Jewellers, I would like a wholesale quote for ${gem.title} (SKU: ${gem.sku}).`
  );

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <Link
          to="/gemstones"
          className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#555555] transition-colors hover:text-[#31a3a3]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Gemstones
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Clean Studio Photo + Angle Switcher */}
          <div className="lg:col-span-6">
            <div className="flex aspect-square items-center justify-center border border-neutral-200 bg-white p-10">
              <img
                src={activeImage}
                alt={gem.title}
                className="h-full w-full object-contain"
              />
            </div>

            {gem.altImage && (
              <div className="mt-3 flex gap-3">
                {[gem.image, gem.altImage].map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setActiveImage(imgSrc)}
                    className={`h-20 w-20 cursor-pointer border bg-white p-2 transition-colors ${
                      activeImage === imgSrc
                        ? 'border-[#31a3a3]'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                    aria-label={`View angle ${idx + 1}`}
                  >
                    <img src={imgSrc} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: B2B Specifications & Actions */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-4">
            <div className="flex items-center gap-2.5">
              <span className="bg-[#f5f5f5] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#31a3a3]">
                {gem.category}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#666666]">
                SKU: {gem.sku}
              </span>
            </div>

            <h1 className="font-serif-heading mt-3 text-[24px] font-medium leading-snug text-[#111111] sm:text-[28px]">
              {gem.title}
            </h1>

            <p className="mt-3 text-[13.5px] leading-relaxed text-[#555555]">
              {gem.description}
            </p>

            {/* Specification Grid */}
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-neutral-200 py-5 text-[12.5px]">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-[#777777]">Color</dt>
                <dd className="mt-0.5 font-medium text-[#111111]">{gem.color}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-[#777777]">Shape / Cut</dt>
                <dd className="mt-0.5 font-medium text-[#111111]">{gem.shape}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-[#777777]">Carat Weight</dt>
                <dd className="tabular-nums mt-0.5 font-medium text-[#111111]">{gem.carat}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-[#777777]">Dimensions</dt>
                <dd className="tabular-nums mt-0.5 font-medium text-[#111111]">{gem.dimensions}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-[#777777]">Clarity / Grade</dt>
                <dd className="mt-0.5 font-medium text-[#111111]">{gem.clarity}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.08em] text-[#777777]">Wholesale MOQ</dt>
                <dd className="mt-0.5 font-medium text-[#111111]">{gem.moq}</dd>
              </div>
            </dl>

            {/* CTAs */}
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex gap-3">
                <a
                  href={`https://wa.me/919950997847?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tactile flex flex-1 items-center justify-center gap-2 bg-[#111111] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#31a3a3]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => toggleWishlist(gem)}
                  className={`btn-tactile flex cursor-pointer items-center justify-center border px-4 py-3.5 ${
                    saved
                      ? 'border-[#31a3a3] bg-[#31a3a3] text-white'
                      : 'border-neutral-300 bg-white text-[#111111] hover:border-[#31a3a3] hover:text-[#31a3a3]'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Stones */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-neutral-200 pt-12">
            <h2 className="font-serif-heading text-[22px] font-medium text-[#111111]">
              More {gem.category} Parcels
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <GemCard key={item.id} gem={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
