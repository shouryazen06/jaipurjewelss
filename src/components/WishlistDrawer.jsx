import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, X } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

export function WishlistDrawer() {
  const { wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, clearWishlist } = useWishlist();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setWishlistOpen(false);
    };
    if (wishlistOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [wishlistOpen, setWishlistOpen]);

  if (!wishlistOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      onClick={() => setWishlistOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Inquiry Wishlist"
    >
      <aside
        className="animate-modal-enter flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div>
            <h2 className="font-serif-heading text-[18px] font-medium text-[#111111]">
              Inquiry Wishlist ({wishlist.length})
            </h2>
            <p className="text-[11px] text-[#666666]">
              Shortlisted Moissanite &amp; CZ lots for your quote
            </p>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="btn-tactile flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#444444] hover:bg-neutral-100 hover:text-[#111111]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {wishlist.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-[13px] font-medium text-[#333333]">
                Your inquiry wishlist is empty.
              </p>
              <p className="mt-1 text-[12px] text-[#777777]">
                Browse our Moissanite &amp; Cubic Zirconia catalog and tap the heart icon to shortlist stones.
              </p>
              <Link
                to="/gemstones"
                onClick={() => setWishlistOpen(false)}
                className="btn-tactile mt-5 bg-[#111111] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#31a3a3]"
              >
                Explore Gemstones
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {wishlist.map((gem) => (
                <li key={gem.id} className="flex items-center gap-4 py-4">
                  <img
                    src={gem.image}
                    alt={gem.title}
                    className={`h-16 w-16 shrink-0 border border-neutral-100 object-contain p-1 ${gem.imageClass || ''}`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-medium uppercase tracking-[0.03em] text-[#111111]">
                      {gem.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#666666]">
                      {gem.color} • {gem.dimensions} • SKU: {gem.sku}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(gem)}
                    aria-label={`Remove ${gem.title}`}
                    className="btn-tactile cursor-pointer p-1.5 text-neutral-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {wishlist.length > 0 && (
          <div className="border-t border-neutral-200 bg-[#fafafa] p-6">
            <div className="flex gap-3">
              <Link
                to="/contact"
                onClick={() => setWishlistOpen(false)}
                className="btn-tactile flex-1 bg-[#111111] py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#31a3a3]"
              >
                Submit Inquiry ({wishlist.length})
              </Link>
              <button
                type="button"
                onClick={clearWishlist}
                className="btn-tactile cursor-pointer border border-neutral-300 bg-white px-4 py-3 text-[11px] font-medium uppercase tracking-[0.08em] text-[#444444] hover:border-[#111111] hover:text-[#111111]"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
