"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/lib/store/store";
import { useAuth } from "react-oidc-context";

import {
  setAuthenticated,
  setCurrentUser,
  removeCurrentUser,
  User,
} from "@/lib/features/auth/authSlice";

import { HiMenuAlt2 } from "react-icons/hi";
import SearchBar from "./SearchBar";
import { ToggleTheme } from "./ToggleTheme";
import MobileMenu from "./MobileMenu";
import Modal from "./Modal";

export default function Navbar() {
  const dispatch = useDispatch<AppDispatch>();

  const authState = useSelector((state: RootState) => state.auth);
  const isAuthenticated = authState?.isAuthenticated ?? false;
  const currentUser = authState?.currentUser ?? null;

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const auth = useAuth();

  useEffect(() => {
    if (!auth) return;

    if (auth.isAuthenticated && auth.user) {
      const user: User = {
        id: auth.user.profile.sub ?? "",
        name: auth.user.profile.name ?? "Utilisateur",
        email: auth.user.profile.email ?? "inconnu@example.com",
        picture: auth.user.profile.picture ?? "",
      };
      dispatch(setCurrentUser(user));
      dispatch(setAuthenticated(true));
    } else {
      dispatch(setAuthenticated(false));
      dispatch(setCurrentUser(null));
    }
  }, [auth, dispatch]);

  const handleLogin = () => {
    auth?.signinRedirect();
  };

  const handleLogout = async () => {
    try {
      await auth?.signoutRedirect();
      dispatch(removeCurrentUser());
      dispatch(setAuthenticated(false));
      setIsConfirm(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <>
      <div className="navbar px-default py-3 bg-secondary shadow-lg border-b sticky top-0 left-0 z-50">
        <nav className="flex gap-6 items-center justify-between">
          {/* LOGO */}
          <div className="left flex gap-6 items-center flex-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/echry-logo.png"
                width={42}
                height={42}
                alt="Logo"
                className="rounded-full"
              />
              <span className="font-bold text-xl">Ech-Ry</span>
            </Link>

            {/* SEARCH BAR */}
            <div className="search flex-1 max-w-sm hidden md:block">
              <SearchBar />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="right flex gap-6 items-center">
            {/* DESKTOP LINKS */}
            <div className="links hidden lg:block">
              <ul className="flex gap-6 items-center">
                <li><Link href="/shops">Shops</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/offers">Offers</Link></li>
              </ul>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className="menu text-3xl hidden md:block lg:hidden"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              <HiMenuAlt2 />
            </button>

            {/* AUTH */}
            {!isAuthenticated ? (
              <button
                onClick={handleLogin}
                className="px-4 py-2 rounded-lg bg-primary text-white"
              >
                Se connecter
              </button>
            ) : (
              <div className="flex items-center gap-3">
                {/* Avatar utilisateur */}
                {currentUser?.picture && (
                  <Image
                    src={currentUser.picture}
                    alt={currentUser.name ?? "Utilisateur"}
                    width={32}
                    height={32}
                    className="rounded-full border"
                  />
                )}
                {/* Nom utilisateur */}
                <span className="font-semibold">
                  {currentUser?.name ?? "Utilisateur"}
                </span>
                {/* Bouton logout */}
                <button
                  onClick={() => setIsConfirm(true)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg"
                >
                  Logout
                </button>
              </div>
            )}

            {/* THEME TOGGLE */}
            <div className="hidden lg:block">
              <ToggleTheme />
            </div>
          </div>
        </nav>
      </div>

      {/* MOBILE MENU */}
      <MobileMenu isOpen={isMobileOpen} setIsOpen={setIsMobileOpen} />

      {/* LOGOUT CONFIRM MODAL */}
      <Modal isOpen={isConfirm} setIsOpen={setIsConfirm} className="w-fit h-fit">
        <div className="p-5 rounded-lg flex flex-col justify-center items-center text-center gap-3">
          <h2 className="text-lg">Êtes-vous sûr de vouloir vous déconnecter ?</h2>
          <div className="flex justify-between items-center gap-4">
            <button
              type="button"
              onClick={() => setIsConfirm(false)}
              className="px-4 py-2 bg-gray-300 rounded-lg"
            >
              Non
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg"
            >
              Oui
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
