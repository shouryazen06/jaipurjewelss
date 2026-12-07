import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

export function GemCard({ gem }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(gem.id);

  return (
    <article className="group flex flex-col bg-white">
      <div className="relative aspect-square w-full overflow-hidden border border-neutral-100 bg-white">
        <Link
          to={`/gemstone/${gem.id}`}
          className="block h-full w-full focus:outline-none"
          aria-label={gem.title}
        >
          <img
            src={gem.image}
            alt={gem.title}
            loading="lazy"
            className={`h-full w-full object-contain p-4 ${
              gem.altImage
                ? 'transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:opacity-0'
                : ''
            }`}
          />
          {gem.altImage && (
            <img
              src={gem.altImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full bg-white object-contain p-4 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Minimalist Category Tag */}
        <span className="pointer-events-none absolute left-3 top-3 bg-[#f5f5f5] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#444444]">
          {gem.category}
        </span>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(gem);
          }}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`btn-tactile absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border shadow-2xs ${
            saved
              ? 'border-[#31a3a3] bg-[#31a3a3] text-white'
              : 'border-neutral-200 bg-white text-[#111111] opacity-0 group-hover:opacity-100 hover:border-[#31a3a3] hover:text-[#31a3a3]'
          }`}
        >
          <Heart className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Spec-First Card Footer */}
      <div className="pt-3.5">
        <Link
          to={`/gemstone/${gem.id}`}
          className="line-clamp-2 block text-left text-[12px] font-medium uppercase leading-[1.45] tracking-[0.04em] text-[#111111] transition-colors duration-150 hover:text-[#31a3a3]"
        >
          {gem.title}
        </Link>
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#666666]">
          <span className="tabular-nums">{gem.color} • {gem.clarity}</span>
          <span className="tabular-nums font-medium text-[#31a3a3]">{gem.dimensions}</span>
        </div>
      </div>
    </article>
  );
}
