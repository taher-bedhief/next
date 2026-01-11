"use client";

import { useAuth } from "react-oidc-context";
import { useState } from "react";
import Link from "next/link";
import { HiMenuAlt2 } from "react-icons/hi";
import { IoChevronDownOutline } from "react-icons/io5";

import Logo from "@/assets/Logo";
import MobileMenu from "./MobileMenu";
import SearchBar from "./SearchBar";
import { ToggleTheme } from "./ToggleTheme";
import { Button } from "./ui/button";

const links = [
  { title: "Shops", url: "/shops" },
  { title: "Contact", url: "/contact" },
  { title: "Offers", url: "/offers" },
  {
    title: "Pages",
    url: "",
    subLinks: [
      { title: "Profile", url: "/profile" },
      { title: "Contact Us", url: "/contact" },
      { title: "Checkout", url: "/checkout" },
      { title: "Orders", url: "/profile/orders" },
    ],
  },
];

const Navbar = () => {
  const auth = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // 👉 Debug complet
  console.log("Auth state:", auth);
  console.log("isAuthenticated:", auth.isAuthenticated);
  console.log("isLoading:", auth.isLoading);
  console.log("user:", auth.user);
  console.log("error:", auth.error);

  // 👉 Vérifier les variables d'environnement
  console.log("NEXT_PUBLIC_COGNITO_DOMAIN:", process.env.NEXT_PUBLIC_COGNITO_DOMAIN);
  console.log("NEXT_PUBLIC_COGNITO_CLIENT_ID:", process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID);
  console.log("NEXT_PUBLIC_COGNITO_REDIRECT_URI:", process.env.NEXT_PUBLIC_COGNITO_REDIRECT_URI);
  console.log("NEXT_PUBLIC_COGNITO_LOGOUT_URI:", process.env.NEXT_PUBLIC_COGNITO_LOGOUT_URI);

  // Logout avec reset du contexte
  const handleLogout = () => {
    const domain = process.env.NEXT_PUBLIC_COGNITO_DOMAIN || "https://auth.ech-ry.com";
    const clientId = process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!;
    const logoutUri = process.env.NEXT_PUBLIC_COGNITO_LOGOUT_URI!;

    // 👉 Debug logout
    console.log("Logout URL:", `${domain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`);

    // 👉 vider le contexte côté client
    auth.removeUser();

    // 👉 redirection vers Cognito Hosted UI logout
    const url = `${domain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
    window.location.href = url;
  };

  return (
    <>
      <div className="navbar px-default py-3 bg-secondary shadow-lg border-b sticky top-0 left-0 z-50">
        <nav className="flex gap-6 items-center justify-between">
          {/* Left: logo + search */}
          <div className="left flex gap-6 items-center flex-1">
            <Logo />
            <div className="search flex-1 max-w-sm hidden md:block">
              <SearchBar />
            </div>
          </div>

          {/* Right: links + buttons */}
          <div className="right flex gap-6 items-center">
            {/* Desktop links */}
            <div className="links hidden lg:block">
              <ul className="flex gap-6 items-center">
                {links.map((link) => (
                  <li className="group relative" key={link.title}>
                    <Link
                      href={link.url || "#"}
                      className="flex gap-1 items-center group-hover:text-primary transition-colors duration-300"
                    >
                      <span>{link.title}</span>
                      {link.subLinks && <IoChevronDownOutline />}
                    </Link>
                    {link.subLinks && (
                      <ul className="invisible scale-95 translate-y-2 opacity-0 absolute top-[130%] right-0 w-[160px] border bg-card rounded-lg transition-all duration-150 shadow-lg p-0.5 group-hover:visible group-hover:scale-100 group-hover:translate-y-0 group-hover:opacity-100">
                        {link.subLinks.map((sublink) => (
                          <li key={sublink.url}>
                            <Link
                              href={sublink.url}
                              className="block px-3 py-2 hover:bg-accent rounded-lg"
                            >
                              {sublink.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className="menu text-3xl hidden md:block lg:hidden"
              title="menu"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              <HiMenuAlt2 />
            </button>

            {/* Theme toggle */}
            <div className="hidden lg:block">
              <ToggleTheme />
            </div>

            {/* Login / Logout */}
            {auth.isLoading ? (
              <p>Loading...</p>
            ) : !auth.isAuthenticated ? (
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    console.log("Signin redirect triggered");
                    auth.signinRedirect();
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                  Login
                </Button>
                <Link href="/register">
                  <Button>Join</Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1">
                <Button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white rounded"
                >
                  Logout
                </Button>
                <span className="text-sm text-primary">
                  {auth.user?.profile?.name ?? auth.user?.profile?.email}
                </span>
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <MobileMenu isOpen={isMobileOpen} setIsOpen={setIsMobileOpen} />
    </>
  );
};

export default Navbar;
