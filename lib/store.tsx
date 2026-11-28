"use client";

import type {
  CartItem as BackendCartItem,
  Product,
  SizeVariant,
  WishlistItem as BackendWishlistItem,
} from "@/types/backend";
import {
  createRemoteCartItem,
  createRemoteWishlistItem,
  deleteRemoteCartItem,
  deleteRemoteWishlistItem,
  loadCollections,
  resolveSizeVariantIdAction,
  updateRemoteCartItem,
} from "@/components/actions/collections";
import { getSession, SessionProvider } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { getAuthenticatedState } from "@/components/actions/authenticatedState";
import {
  buildCartStateFromProduct,
  clearPersistedUserData,
  mapCartItems,
  mapWishlistItem,
  readStorage,
  STORAGE_KEYS,
  type CartState,
  type User,
  type WishlistState,
} from "@/lib/store-utils";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type StoreContextValue = {
  cart: CartState[];
  wishlist: WishlistState[];
  user: User | null;
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, variant?: SizeVariant) => Promise<void>;
  updateQuantity: (variantId: number, quantity: number) => Promise<void>;
  removeFromCart: (variantId: number) => Promise<void>;
  clearCart: () => void;
  toggleWishlist: (product: Product) => Promise<void>;
  isWishlisted: (productId: number) => boolean;
  setUser: (user: User | null) => void;
  setCart: (items?: BackendCartItem[]) => void;
  setWishlist: (items?: BackendWishlistItem[]) => void;
  syncAuthenticatedState: () => Promise<void>;
  clearUserData: () => void;
  collectionError: string | null;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [cart, setCartItems] = useState<CartState[]>([]);
  const [wishlist, setWishlistItems] = useState<WishlistState[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [collectionError, setCollectionError] = useState<string | null>(null);

  const lastSyncedUserRef = useRef<string | null | undefined>(undefined);
  const authSyncPromiseRef = useRef<Promise<void> | null>(null);

  const clearUserData = useCallback(() => {
    clearPersistedUserData();
    setCartItems([]);
    setWishlistItems([]);
    setUser(null);
    setCollectionError(null);
  }, []);

  const setCollections = useCallback(
    (remoteCart: BackendCartItem[], remoteWishlist: BackendWishlistItem[]) => {
      setCartItems(mapCartItems(remoteCart));
      setWishlistItems(remoteWishlist.map(mapWishlistItem));
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;

    getSession()
      .then((session) => {
        if (cancelled) return;

        if (!session?.user?.email) {
          clearUserData();
        } else {
          const cachedCart = readStorage<CartState[]>(STORAGE_KEYS.cart, []).filter(
            (item) => typeof item?.variantId === "number" && item.quantity > 0,
          );
          setCartItems(cachedCart);
          setWishlistItems(readStorage(STORAGE_KEYS.wishlist, []));
          setUser({
            name: session.user.name ?? session.user.email,
            email: session.user.email,
          });
        }
        setHydrated(true);
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("Unable to verify the authentication session:", error);
        clearUserData();
        setHydrated(true);
      });

    return () => {
      cancelled = true;
    };
  }, [clearUserData]);

  const setCart = useCallback((items: BackendCartItem[] = []) => {
    setCartItems(mapCartItems(items));
  }, []);

  const setWishlist = useCallback((items: BackendWishlistItem[] = []) => {
    setWishlistItems(items.map(mapWishlistItem));
  }, []);

  const syncAuthenticatedState = useCallback(async () => {
    if (authSyncPromiseRef.current) return authSyncPromiseRef.current;

    const sync = getAuthenticatedState()
      .then((state) => {
        if (state.error || !state.user) {
          clearUserData();
          return;
        }
        lastSyncedUserRef.current = state.user.email;
        setUser(state.user);
        setCollections(state.cart, state.wishlist);
      })
      .finally(() => {
        authSyncPromiseRef.current = null;
      });

    authSyncPromiseRef.current = sync;
    return sync;
  }, [clearUserData, setCollections]);

  useEffect(() => {
    if (!hydrated) return;

    const userKey = user?.email ?? null;
    if (lastSyncedUserRef.current === userKey) return;
    if (!user) return;

    let cancelled = false;
    loadCollections()
      .then(({ cart: remoteCart, wishlist: remoteWishlist, authenticated }) => {
        if (cancelled) return;
        if (!authenticated) {
          clearUserData();
          lastSyncedUserRef.current = null;
          setCollectionError("Your session expired. Please log in again.");
          return;
        }
        lastSyncedUserRef.current = userKey;
        setCollections(remoteCart, remoteWishlist);
        setCollectionError(null);
      })
      .catch((error) => {
        if (cancelled) return;
        lastSyncedUserRef.current = undefined;
        console.error("Unable to synchronize cart and wishlist:", error);
        setCollectionError("Unable to synchronize your cart and wishlist.");
      });

    return () => {
      cancelled = true;
    };
  }, [clearUserData, hydrated, setCollections, user]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated)
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [hydrated, wishlist]);

  useEffect(() => {
    if (!hydrated) return;
    if (user) localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEYS.user);
  }, [hydrated, user]);

  const reportCollectionError = useCallback(
    (message: string, userMessage: string, error: unknown) => {
      console.error(message, error);
      setCollectionError(userMessage);
    },
    [],
  );

  const requireAuthentication = useCallback(() => {
    if (user) return true;

    const callbackUrl = pathname || "/";
    router.push(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
    return false;
  }, [pathname, router, user]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      user,
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      cartTotal: cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      ),
      addToCart: async (product, variant) => {
        if (!requireAuthentication()) return;

        const targetVariant =
          variant ??
          product.size_variants?.find((entry) => entry.stock > 0) ??
          product.size_variants?.[0];

        try {
          const variantId =
            targetVariant?.id ??
            (await resolveSizeVariantIdAction(product.id, targetVariant?.size));

          if (!variantId) {
            setCollectionError(
              "No available size variant was found for this product.",
            );
            return;
          }

          const existing = cart.find((item) => item.variantId === variantId);
          const nextQuantity = existing ? existing.quantity + 1 : 1;
          const result = await createRemoteCartItem(variantId, nextQuantity);

          if (result.isFullCart) {
            setCartItems(mapCartItems(result.items));
          } else {
            const matched = mapCartItems(result.items).find(
              (entry) => entry.variantId === variantId,
            );
            const nextEntry =
              matched ??
              buildCartStateFromProduct(
                product,
                variantId,
                nextQuantity,
                targetVariant,
                result.items[0]?.id,
              );

            setCartItems((items) =>
              existing
                ? items.map((item) =>
                    item.variantId === variantId ? nextEntry : item,
                  )
                : [...items, nextEntry],
            );
          }
          setCollectionError(null);
        } catch (error) {
          reportCollectionError(
            "Unable to add item to cart:",
            "Unable to update your cart.",
            error,
          );
        }
      },
      updateQuantity: async (variantId, quantity) => {
        if (!requireAuthentication()) return;

        try {
          if (quantity > 0) {
            const result = await updateRemoteCartItem(variantId, quantity);
            if (result.isFullCart) {
              setCartItems(mapCartItems(result.items));
            } else {
              const matched = mapCartItems(result.items).find(
                (entry) => entry.variantId === variantId,
              );
              setCartItems((items) =>
                items.map((entry) =>
                  entry.variantId === variantId
                    ? (matched ?? { ...entry, quantity })
                    : entry,
                ),
              );
            }
          } else {
            const result = await deleteRemoteCartItem(variantId);
            if (result.isFullCart) {
              setCartItems(mapCartItems(result.items));
            } else {
              setCartItems((items) =>
                items.filter((entry) => entry.variantId !== variantId),
              );
            }
          }
          setCollectionError(null);
        } catch (error) {
          reportCollectionError(
            "Unable to update cart item:",
            "Unable to update your cart.",
            error,
          );
        }
      },
      removeFromCart: async (variantId) => {
        if (!requireAuthentication()) return;

        try {
          const result = await deleteRemoteCartItem(variantId);
          if (result.isFullCart) {
            setCartItems(mapCartItems(result.items));
          } else {
            setCartItems((items) =>
              items.filter((entry) => entry.variantId !== variantId),
            );
          }
          setCollectionError(null);
        } catch (error) {
          reportCollectionError(
            "Unable to remove cart item:",
            "Unable to update your cart.",
            error,
          );
        }
      },
      clearCart,
      toggleWishlist: async (product) => {
        if (!requireAuthentication()) return;

        const existing = wishlist.find((item) => item.id === product.id);
        try {
          if (existing?.backendId) {
            await deleteRemoteWishlistItem(existing.backendId);
          } else {
            const remote = await createRemoteWishlistItem(product.id);
            setWishlistItems((items) => [
              ...items,
              { ...product, backendId: remote.id },
            ]);
            setCollectionError(null);
            return;
          }
          setCollectionError(null);
        } catch (error) {
          reportCollectionError(
            "Unable to update wishlist:",
            "Unable to update your wishlist.",
            error,
          );
          return;
        }
        setWishlistItems((items) =>
          existing
            ? items.filter((item) => item.id !== product.id)
            : [...items, product],
        );
      },
      isWishlisted: (productId) => wishlist.some((item) => item.id === productId),
      setUser,
      setCart,
      setWishlist,
      syncAuthenticatedState,
      clearUserData,
      collectionError,
    }),
    [
      cart,
      clearCart,
      clearUserData,
      collectionError,
      reportCollectionError,
      requireAuthentication,
      setCart,
      setWishlist,
      syncAuthenticatedState,
      user,
      wishlist,
    ],
  );

  return (
    <SessionProvider>
      <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
    </SessionProvider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
