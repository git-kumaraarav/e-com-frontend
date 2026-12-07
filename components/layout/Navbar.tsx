"use client";

import { cn } from "@/lib/utils";
import i from "@/public/company_info.json";
import Image from "next/image";
import {
  faHeart,
  faRightFromBracket,
  faRightToBracket,
  faGear,
  faEnvelope,
  faCartShopping,
  faUser,
  faUserPlus,
  faBoxOpen,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import SearchBox from "@/components/shared/SearchBox";
import { useStore } from "@/lib/store";
import ThemeChanger, { ThemeSync } from "@/components/shared/ThemeChanger";
import { signOut } from "next-auth/react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
const Navbar = ({ className }: { className?: string }) => {
  const { user, cartCount, clearUserData } = useStore();
  const router = useRouter();
  const [isLoggingOut, startLogout] = useTransition();
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const logout = () => {
    setLogoutError(null);
    startLogout(async () => {
      try {
        await signOut({ redirect: false });
        clearUserData();
        router.push("/");
      } catch (error) {
        console.error("Logout failed:", error);
        setLogoutError("Unable to log out. Please try again.");
      }
    });
  };

  return (
    <header
      className={cn(
        "sticky top-3 z-20 mt-3 flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/95 p-3 shadow-sm backdrop-blur",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2 md:flex-none">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <Image
            src={i.logo_url}
            alt="Logo"
            width={36}
            height={36}
            className="rounded-lg object-cover"
          />
          <span className="truncate font-heading text-lg font-semibold">
            {i.company_name}
          </span>
        </Link>
      </div>

      <div className="hidden max-w-xl flex-1 items-center justify-center md:flex">
        <SearchBox />
      </div>

      <ThemeSync />
      <button
        type="button"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
      >
        <FontAwesomeIcon
          icon={isMobileMenuOpen ? faXmark : faBars}
          className="size-5"
          aria-hidden="true"
        />
      </button>



      {logoutError && (
        <p className="basis-full text-sm text-destructive" role="alert">
          {logoutError}
        </p>
      )}

      <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
        {user ? (
          <NavigationMenu align="end">
            <NavigationMenuList className="flex items-center gap-1">
              <NavigationMenuItem>
                <NavigationMenuTrigger>
                  <FontAwesomeIcon icon={faUser} className="mr-2 inline-block size-4" />
                  {user.name?.split(" ")[0] ?? user.email?.split("@")[0] ?? "Account"}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="w-56 bg-card text-foreground">
                  <div className="grid gap-1">
                    <NavigationMenuLink
                      render={<Link href="/u/manage-account" />}
                      closeOnClick
                    >
                      <FontAwesomeIcon icon={faUser} className="mr-2 inline-block size-4" aria-hidden="true" />
                      Manage Account
                    </NavigationMenuLink>
                    <NavigationMenuLink
                      render={<Link href="/u/manage-account" />}
                      closeOnClick
                    >
                      <FontAwesomeIcon icon={faGear} className="mr-2 inline-block size-4" aria-hidden="true" />
                      Settings
                    </NavigationMenuLink>

                    <NavigationMenuLink
                      render={<Link href="/u/wishlist" />}
                      closeOnClick
                    >
                      <FontAwesomeIcon icon={faHeart} className="mr-2 inline-block size-4" aria-hidden="true" />
                      Wishlist
                    </NavigationMenuLink>
                    <NavigationMenuLink
                      render={
                        <button
                          type="button"
                          disabled={isLoggingOut}
                          aria-busy={isLoggingOut}
                        />
                      }
                      closeOnClick
                      onClick={logout}
                    >
                      <FontAwesomeIcon icon={faRightFromBracket} className="mr-2 inline-block size-4" aria-hidden="true" />
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </NavigationMenuLink>
                    <NavigationMenuLink
                      render={<Link href="/u/orders-and-returns" />}
                      closeOnClick
                    >
                      <FontAwesomeIcon icon={faEnvelope} className="mr-2 inline-block size-4" aria-hidden="true" />
                      Order History
                    </NavigationMenuLink>
                    <ThemeChanger />
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link href="/u/orders-and-returns" />}
                  closeOnClick
                >
                  <FontAwesomeIcon icon={faBoxOpen} className="size-4" aria-hidden="true" />
                  Orders & Returns
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link href="/u/cart" />}
                  closeOnClick
                >
                  <FontAwesomeIcon icon={faCartShopping} className="size-4" />
                  Cart
                  {cartCount > 0 && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                      {cartCount}
                    </span>
                  )}
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        ) : (
          <NavigationMenu align="end">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link href="/login" />}
                  closeOnClick
                >
                  <FontAwesomeIcon icon={faRightToBracket} className="size-4" aria-hidden="true" />
                  Login
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<Link href="/register" />}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  closeOnClick
                >
                  <FontAwesomeIcon icon={faUserPlus} className="size-4" aria-hidden="true" />
                  Register
                </NavigationMenuLink>

              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        )}
      </nav>

      <nav
        id="mobile-navigation"
        className={cn(
          "order-last basis-full flex-col gap-1 md:hidden",
          isMobileMenuOpen ? "flex" : "hidden",
        )}
        aria-label="Mobile navigation"
      >
        <div className="order-last basis-full md:hidden">
          <SearchBox />
        </div>
        {user ? (
          <>
            <Link
              href="/u/manage-account"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <FontAwesomeIcon icon={faUser} className="size-4" aria-hidden="true" />
              Manage Account
            </Link>
            <Link
              href="/u/wishlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <FontAwesomeIcon icon={faHeart} className="size-4" aria-hidden="true" />
              Wishlist
            </Link>
            <Link
              href="/u/orders-and-returns"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <FontAwesomeIcon icon={faBoxOpen} className="size-4" aria-hidden="true" />
              Orders & Returns
            </Link>
            <Link
              href="/u/cart"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <FontAwesomeIcon icon={faCartShopping} className="size-4" aria-hidden="true" />
              Cart
              {cartCount > 0 && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              disabled={isLoggingOut}
              aria-busy={isLoggingOut}
              onClick={() => {
                setIsMobileMenuOpen(false);
                logout();
              }}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-muted disabled:opacity-50"
            >
              <FontAwesomeIcon icon={faRightFromBracket} className="size-4" aria-hidden="true" />
              {isLoggingOut ? "Logging out..." : "Logout"}
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
            >
              <FontAwesomeIcon icon={faRightToBracket} className="size-4" aria-hidden="true" />
              Login
            </Link>
            <Link
              href="/register"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-primary hover:bg-muted"
            >
              <FontAwesomeIcon icon={faUserPlus} className="size-4" aria-hidden="true" />
              Register
            </Link>
          </>
        )}
        <ThemeChanger />
      </nav>
    </header>
  );
};

export default Navbar;
