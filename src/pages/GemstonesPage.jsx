import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RotateCcw, Search } from 'lucide-react';
import { COLOR_SWATCHES, GEMSTONE_CATALOG, GEM_SHAPES } from '../data/gems';
import { GemCard } from '../components/GemCard';
import { ShapeIcon } from '../components/ShapeIcon';

export function GemstonesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = searchParams.get('category') || 'All';
  const activeColor = searchParams.get('color') || 'All';
  const activeShape = searchParams.get('shape') || 'All';
  const query = searchParams.get('q') || '';

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredGems = useMemo(() => {
    return GEMSTONE_CATALOG.filter((gem) => {
      if (activeCategory !== 'All' && gem.category !== activeCategory) return false;
      if (activeColor !== 'All' && gem.color !== activeColor) return false;
      if (activeShape !== 'All' && gem.shape !== activeShape) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${gem.title} ${gem.category} ${gem.color} ${gem.shape} ${gem.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, activeColor, activeShape, query]);

  const hasFilters =
    activeCategory !== 'All' || activeColor !== 'All' || activeShape !== 'All' || query.trim() !== '';

  return (
    <main className="bg-white">
      {/* Page Header */}
      <section className="border-b border-neutral-200 bg-[#fafafa] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#31a3a3]">
            Wholesale Catalog
          </p>
          <h1 className="font-serif-heading mt-2 text-[32px] font-medium text-[#111111] sm:text-[38px]">
            Moissanite &amp; Cubic Zirconia — All Colors
          </h1>
          <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-[#555555]">
            Browse our calibrated loose gemstone inventory. Filter by stone family, color spectrum, or precision cut, and shortlist items to your inquiry wishlist for same-day wholesale quotes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        {/* Filter Controls */}
        <div className="space-y-6 border-b border-neutral-200 pb-8">
          {/* Row 1: Category Tabs + Search */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {['All', 'Moissanite', 'Cubic Zirconia'].map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => updateFilter('category', cat)}
                    className={`btn-tactile cursor-pointer px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] ${
                      active
                        ? 'bg-[#111111] text-white'
                        : 'border border-neutral-200 bg-white text-[#444444] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                  >
                    {cat === 'All' ? 'All Gemstones' : cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
              <input
                type="text"
                value={query}
                onChange={(e) => updateFilter('q', e.target.value)}
                placeholder="Filter by SKU, color, cut..."
                className="w-full border border-neutral-300 bg-white py-2.5 pl-9 pr-3 text-[12.5px] text-[#111111] placeholder:text-[#888888] focus:border-[#31a3a3] focus:outline-none"
              />
            </div>
          </div>

          {/* Row 2: Color Swatches */}
          <div>
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
              Filter by Color
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => updateFilter('color', 'All')}
                className={`btn-tactile cursor-pointer px-3.5 py-1.5 text-[11px] font-medium ${
                  activeColor === 'All'
                    ? 'bg-[#31a3a3] text-white'
                    : 'border border-neutral-200 bg-white text-[#555555] hover:border-[#111111]'
                }`}
              >
                All Colors
              </button>
              {COLOR_SWATCHES.map((swatch) => {
                const active = activeColor === swatch.name;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => updateFilter('color', active ? 'All' : swatch.name)}
                    className={`btn-tactile flex cursor-pointer items-center gap-2 border px-3 py-1.5 text-[11px] font-medium ${
                      active
                        ? 'border-[#31a3a3] bg-[#31a3a3]/10 text-[#111111]'
                        : 'border-neutral-200 bg-white text-[#555555] hover:border-[#111111]'
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border"
                      style={{ backgroundColor: swatch.hex, borderColor: swatch.border }}
                    />
                    <span>{swatch.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 3: Shape Pills */}
          <div>
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
              Filter by Shape / Cut
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateFilter('shape', 'All')}
                className={`btn-tactile cursor-pointer px-3.5 py-1.5 text-[11px] font-medium ${
                  activeShape === 'All'
                    ? 'bg-[#111111] text-white'
                    : 'border border-neutral-200 bg-white text-[#555555] hover:border-[#111111]'
                }`}
              >
                All Shapes
              </button>
              {GEM_SHAPES.map((shape) => {
                const active = activeShape === shape.id;
                return (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => updateFilter('shape', active ? 'All' : shape.id)}
                    className={`btn-tactile flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-[11px] font-medium ${
                      active
                        ? 'border-[#31a3a3] bg-[#31a3a3]/10 text-[#111111]'
                        : 'border-neutral-200 bg-white text-[#555555] hover:border-[#111111]'
                    }`}
                  >
                    <ShapeIcon shape={shape.id} className="h-4 w-4" />
                    <span>{shape.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Result Count & Reset */}
        <div className="mt-6 flex items-center justify-between text-[12px] text-[#666666]">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-[#111111]">{filteredGems.length}</span> of{' '}
            {GEMSTONE_CATALOG.length} calibrated parcels
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#31a3a3] hover:text-[#111111]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredGems.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {filteredGems.map((gem) => (
              <GemCard key={gem.id} gem={gem} />
            ))}
          </div>
        ) : (
          <div className="my-16 border border-neutral-200 bg-[#fafafa] px-6 py-14 text-center">
            <p className="font-serif-heading text-[20px] font-medium text-[#111111]">
              No matching parcels found in current view
            </p>
            <p className="mt-2 text-[13px] text-[#666666]">
              We cut custom millimeter sizes and fancy colors on request in our Jaipur workshop.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="btn-tactile cursor-pointer border border-neutral-300 bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#111111] hover:border-[#111111]"
              >
                Show All Gemstones
              </button>
              <Link
                to="/contact"
                className="btn-tactile bg-[#111111] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-[#31a3a3]"
              >
                Request Custom Cut
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
