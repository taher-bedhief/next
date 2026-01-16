"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import Modal from "../Modal";
import { Button } from "../ui/button";

const links = [
  { title: "Profile", url: "/profile" },
  { title: "Change Password", url: "/profile/change-password" },
  { title: "My Orders", url: "/profile/orders" },
  { title: "My Wishlists", url: "/profile/wishlists" },
];

const ProfileSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isConfirm, setIsConfirm] = useState(false);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setIsConfirm(false);
      router.push("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <>
      <div className="p-5">
        <AnimatePresence>
          <ul>
            {links.map((link) => (
              <li key={link.url} className="relative">
                <Link
                  href={link.url}
                  className={`${
                    pathname === link.url ? "text-primary" : ""
                  } py-2 px-4 hover:bg-accent block transition-colors`}
                >
                  {link.title}
                </Link>

                {pathname === link.url && (
                  <motion.div
                    layout
                    layoutId="slideline"
                    className="absolute top-0 left-0 w-1 h-full bg-primary rounded-lg"
                  />
                )}
              </li>
            ))}

            <li className="border-t">
              <button
                className="py-2 px-4 hover:bg-accent block w-full text-left"
                onClick={() => setIsConfirm(true)}
              >
                Logout
              </button>
            </li>
          </ul>
        </AnimatePresence>
      </div>

      <Modal isOpen={isConfirm} setIsOpen={setIsConfirm}>
        <div className="p-5 flex flex-col items-center gap-3">
          <h2 className="text-lg">Are you sure to logout?</h2>

          <div className="flex gap-4">
            <Button onClick={() => setIsConfirm(false)}>No</Button>
            <Button variant="outline" onClick={handleLogout}>
              Ok
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ProfileSidebar;
