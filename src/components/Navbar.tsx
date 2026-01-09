"use client";

import { useAppSelector } from "@/lib/hooks";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { HiMenuAlt2 } from "react-icons/hi";
import { IoChevronDownOutline } from "react-icons/io5";

import Logo from "@/assets/Logo";
import { setAuthenticated, setCurrentUser } from "@/lib/features/auth/authSlice";

// ⚠️ Importer les actions côté client
import { getUserClient, removeClientCookie } from "@/app/actions.client";

import MobileMenu from "./MobileMenu";
import Modal from "./Modal";
import { ProfileMenu } from "./ProfileMenu";
import SearchBar from "./SearchBar";
import { ToggleTheme } from "./ToggleTheme";
import { Button } from "./ui/button";
import LoginButton from "./LoginButton";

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
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, currentUser } = useAppSelector((state) => state.authSlice);

  const [isConfirm, setIsConfirm] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Vérifier l'authentification et récupérer l'utilisateur
  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await getUserClient();
        if (user) {
          dispatch(setAuthenticated(true));
          dispatch(setCurrentUser({
            id: user.sub ?? "",
            name: user.name ?? "",
            email: user.email ?? "",
            picture: user.picture,
          }));
        } else {
          dispatch(setAuthenticated(false));
          dispatch(setCurrentUser(null));
        }
      } catch (err) {
        console.error(err);
      }
    };
    checkUser();
  }, [dispatch]);

  const handleLogout = async () => {
    try {
      await removeClientCookie("token");
      setIsConfirm(false);
      dispatch(setAuthenticated(false));
      dispatch(setCurrentUser(null));

      // Redirection selon environnement
      const logoutUrl = process.env.NEXT_PUBLIC_COGNITO_LOGOUT_URI || "https://www.ech-ry.com";
      const clientId = process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID || "59mtaokatu9i8d3smkuec4m8ij";
      window.location.href = `${logoutUrl}?client_id=${clientId}&logout_uri=${logoutUrl}`;
    } catch (err) {
      console.error(err);
    }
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
                  <li className="group relative" key={link.url}>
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

            {/* Profile menu + Nom */}
            {isAuthenticated && currentUser && (
              <div className="profile flex items-center gap-2">
                <span className="font-medium text-sm text-primary">
                  {currentUser.name || currentUser.email}
                </span>
                <ProfileMenu setIsOpen={setIsConfirm} />
              </div>
            )}

            {/* Theme toggle */}
            <div className="hidden lg:block">
              <ToggleTheme />
            </div>

            {/* Login / Logout */}
            {!isAuthenticated ? (
              <div className="flex gap-2">
                <LoginButton />
                <Link href="/login">
                  <Button variant="default">Join</Button>
                </Link>
              </div>
            ) : (
              <Button variant="outline" onClick={() => setIsConfirm(true)}>
                Logout
              </Button>
            )}
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <MobileMenu isOpen={isMobileOpen} setIsOpen={setIsMobileOpen} />

      {/* Logout confirmation modal */}
      <Modal isOpen={isConfirm} setIsOpen={setIsConfirm} className="w-fit h-fit">
        <div className="p-5 rounded-lg flex flex-col justify-center items-center text-center gap-3">
          <h2 className="text-lg">Are you sure to logout?</h2>
          <div className="flex gap-4">
            <Button type="button" variant="default" onClick={() => setIsConfirm(false)}>
              No
            </Button>
            <Button
              type="button"
              variant="outline"
              className="border-primary hover:bg-primary hover:text-white"
              onClick={handleLogout}
            >
              Ok
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Navbar;
