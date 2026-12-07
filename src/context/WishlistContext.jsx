import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('jj_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistOpen, setWishlistOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('jj_wishlist', JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  const isWishlisted = (id) => wishlist.some((item) => item.id === id);

  const toggleWishlist = (gem) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === gem.id);
      if (exists) {
        toast.info('Removed from inquiry wishlist', {
          description: gem.title,
        });
        return prev.filter((item) => item.id !== gem.id);
      }
      toast.success('Added to inquiry wishlist', {
        description: gem.title,
        action: {
          label: 'View List',
          onClick: () => setWishlistOpen(true),
        },
      });
      return [...prev, gem];
    });
  };

  const clearWishlist = () => {
    setWishlist([]);
    toast.info('Inquiry wishlist cleared');
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isWishlisted,
        toggleWishlist,
        clearWishlist,
        wishlistOpen,
        setWishlistOpen,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return ctx;
}
