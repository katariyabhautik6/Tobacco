import { useCallback, useEffect, useMemo, useState } from 'react';

function readValidatedIds(storageKey, validMap) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const unique = new Set();
    for (const item of parsed) {
      if (typeof item === 'string' && validMap.has(item)) {
        unique.add(item);
      }
    }
    return Array.from(unique);
  } catch {
    return [];
  }
}

function readValidatedCart(storageKey, validMap) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set();
    const out = [];
    for (const entry of parsed) {
      if (
        entry &&
        typeof entry.id === 'string' &&
        validMap.has(entry.id) &&
        !seen.has(entry.id)
      ) {
        seen.add(entry.id);
        const qty = Number.isFinite(entry.qty) && entry.qty >= 1 ? Math.floor(entry.qty) : 1;
        out.push({ id: entry.id, qty });
      }
    }
    return out;
  } catch {
    return [];
  }
}

function parsePriceNumber(priceStr) {
  if (!priceStr) return 0;
  const num = parseFloat(String(priceStr).replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

/**
 * Reusable hook managing persistent Shopping Bag/Cart entries (with quantities)
 * and Favourites item IDs in localStorage.
 */
export function useSavedCollections(entryById, onNotify) {
  const [cartEntries, setCartEntries] = useState(() =>
    readValidatedCart('fl_cart_entries', entryById)
  );
  const [favouriteIds, setFavouriteIds] = useState(() =>
    readValidatedIds('fl_favourite_ids', entryById)
  );

  useEffect(() => {
    setCartEntries((prev) => prev.filter((e) => entryById.has(e.id)));
    setFavouriteIds((prev) => prev.filter((id) => entryById.has(id)));
  }, [entryById]);

  useEffect(() => {
    try {
      localStorage.setItem('fl_cart_entries', JSON.stringify(cartEntries));
    } catch {
      // Ignore storage errors
    }
  }, [cartEntries]);

  useEffect(() => {
    try {
      localStorage.setItem('fl_favourite_ids', JSON.stringify(favouriteIds));
    } catch {
      // Ignore storage errors
    }
  }, [favouriteIds]);

  const cartItems = useMemo(
    () =>
      cartEntries
        .map((entry) => {
          const item = entryById.get(entry.id);
          if (!item) return null;
          const unitPrice = parsePriceNumber(item.price);
          return {
            ...item,
            qty: entry.qty,
            unitPrice,
            lineTotal: unitPrice * entry.qty
          };
        })
        .filter(Boolean),
    [cartEntries, entryById]
  );

  const cartIds = useMemo(() => cartEntries.map((e) => e.id), [cartEntries]);

  const cartQtyById = useMemo(() => {
    const map = {};
    for (const e of cartEntries) {
      map[e.id] = e.qty;
    }
    return map;
  }, [cartEntries]);

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, e) => sum + e.qty, 0),
    [cartEntries]
  );

  const favouriteItems = useMemo(
    () => favouriteIds.map((id) => entryById.get(id)).filter(Boolean),
    [favouriteIds, entryById]
  );

  const addToCart = useCallback(
    (item) => {
      if (!item?.id || !entryById.has(item.id)) return;
      setCartEntries((prev) => {
        if (prev.some((e) => e.id === item.id)) {
          onNotify?.(`"${item.name}" is already in your Cart`);
          return prev;
        }
        const next = [...prev, { id: item.id, qty: 1 }];
        const count = next.reduce((s, e) => s + e.qty, 0);
        onNotify?.(`Added "${item.name}" to Cart (${count})`);
        return next;
      });
    },
    [entryById, onNotify]
  );

  const updateCartQty = useCallback((id, delta) => {
    setCartEntries((prev) =>
      prev
        .map((e) => (e.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback(
    (id) => {
      const target = entryById.get(id);
      setCartEntries((prev) => prev.filter((e) => e.id !== id));
      if (target) {
        onNotify?.(`Removed "${target.name}" from Cart`);
      }
    },
    [entryById, onNotify]
  );

  const clearCart = useCallback(
    (silent = false) => {
      setCartEntries([]);
      if (!silent) onNotify?.('Cleared all items from Cart');
    },
    [onNotify]
  );

  const toggleFavourite = useCallback(
    (item) => {
      if (!item?.id || !entryById.has(item.id)) return;
      setFavouriteIds((prev) => {
        const exists = prev.includes(item.id);
        if (exists) {
          onNotify?.(`Removed "${item.name}" from Favourites`);
          return prev.filter((id) => id !== item.id);
        }
        const next = [...prev, item.id];
        onNotify?.(`Saved "${item.name}" to Favourites (${next.length})`);
        return next;
      });
    },
    [entryById, onNotify]
  );

  const clearFavourites = useCallback(() => {
    setFavouriteIds([]);
    onNotify?.('Cleared all saved Favourites');
  }, [onNotify]);

  return {
    cartIds,
    cartQtyById,
    cartCount,
    cartItems,
    favouriteIds,
    favouriteItems,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleFavourite,
    clearFavourites
  };
}
