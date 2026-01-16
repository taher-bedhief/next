"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IoChevronDownOutline } from "react-icons/io5";

import Logo from "@/assets/Logo";
import MobileMenu from "./MobileMenu";
import SearchBar from "./SearchBar";
import { Button } from "./ui/button";

import { useSessionContext } from "@/context/SessionContext";
import { useAppSelector } from "@/lib/hooks"; // ✅ pour lire Redux

export default function Navbar() {
  const { session, loading, refreshSession } = useSessionContext();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // ✅ lire le panier depuis Redux
  const cartItems = useAppSelector((state) => state.cart.cartItems);
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      await refreshSession();
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  if (loading) {
    return (
      <div className="navbar px-default py-3 bg-secondary shadow-lg border-b sticky top-0 left-0 z-50">
        <nav className="flex items-center justify-between">
          <Logo />
          <p>Loading...</p>
        </nav>
      </div>
    );
  }

  const displayName = session?.user?.name || session?.user?.email || "Account";
  const avatarSrc =
    session?.user?.picture ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      displayName
    )}&background=random`;

  return (
    <>
      <div className="navbar px-default py-3 bg-secondary shadow-lg border-b sticky top-0 left-0 z-50">
        <nav className="flex gap-6 items-center justify-between">
          <div className="left flex gap-6 items-center flex-1">
            <Logo />
            <div className="search flex-1 max-w-sm hidden md:block">
              <SearchBar />
            </div>
          </div>

          <div className="right flex gap-6 items-center">
            {/* ✅ Panier */}
            <Link
              href="/cart"
              className="flex items-center gap-2 hover:text-primary"
            >
              🛒 Items {cartItems.length} - ${total.toFixed(2)}
            </Link>

            {/* Non authentifié */}
            {!session?.authenticated && (
              <>
                <Link href="/login">
                  <Button className="px-4 py-2 bg-blue-600 text-white rounded">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button>Register</Button>
                </Link>
              </>
            )}

            {/* Utilisateur authentifié */}
            {session?.authenticated && (
              <div className="relative group">
                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-sm text-primary hover:text-blue-600"
                >
                  <Image
                    src={avatarSrc}
                    alt="User avatar"
                    width={32}
                    height={32}
                    className="rounded-full border"
                  />
                  <span>{displayName}</span>
                  <IoChevronDownOutline />
                </Link>

                <ul className="invisible opacity-0 absolute top-[120%] right-0 w-[200px] border bg-card rounded-lg transition-all duration-150 shadow-lg p-0.5 group-hover:visible group-hover:opacity-100">
                  <li>
                    <Link
                      href="/profile"
                      className="block px-3 py-2 hover:bg-accent rounded-lg"
                    >
                      Profile
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-3 py-2 hover:bg-accent rounded-lg"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </nav>
      </div>

      <MobileMenu isOpen={isMobileOpen} setIsOpen={setIsMobileOpen} />
    </>
  );
}
