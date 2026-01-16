"use client";

import categories from "@/data/categories.json";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HiMiniXMark } from "react-icons/hi2";
import { RiMenuFoldLine } from "react-icons/ri";
import { Button } from "../ui/button";

// ✅ Typage strict pour les catégories
interface SubCategory {
  name: string;
  search_link: string;
}

interface Category {
  name: string;
  search_link: string;
  img?: string; // optionnelle
  subcategories?: SubCategory[]; // optionnelle
}

type CategoriesType = Category[];

const SidebarTwo = ({ isMobile = false }: { isMobile?: boolean }) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // ✅ Cast pour que TS reconnaisse bien le type
  const _categories: CategoriesType =
    (Object.entries(categories.categories).find((c) =>
      pathname.includes(c[0])
    )?.[1] as CategoriesType) || [];

  return (
    <>
      {/* Mobile */}
      {isMobile && (
        <>
          <div className="btn lg:hidden" onClick={() => setOpen(!open)}>
            <Button type="button" variant="outline" className="gap-2">
              <RiMenuFoldLine /> <span>Categories</span>
            </Button>
          </div>
          <AnimatePresence>
            {open && (
              <motion.div className="fixed top-0 left-0 h-screen z-50 w-full">
                <div
                  className="fixed top-0 left-0 w-full h-screen bg-black/60"
                  onClick={() => setOpen(false)}
                />
                <motion.div className="max-w-[300px] bg-secondary px-5 py-7 h-full overflow-auto">
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-2xl font-semibold">Menu</h2>
                    <Button
                      type="button"
                      className="rounded-full h-10 w-10 p-0 text-xl hover:border-primary hover:text-primary"
                      variant="outline"
                      onClick={() => setOpen(false)}
                    >
                      <HiMiniXMark />
                    </Button>
                  </div>

                  {/* ✅ Bloc Menu */}
                  <ul className="space-y-2 mb-6">
                    <li><Link href="/cart">🛒 Cart</Link></li>
                    <li><Link href="/wishlists">❤️ Wishlists</Link></li>
                    <li><Link href="/checkout">💳 Checkout</Link></li>
                  </ul>

                  <h2 className="text-2xl font-semibold mb-3">Categories</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {_categories.map((c) => (
                      <Link
                        key={c.name}
                        href={c.search_link}
                        onClick={() => setOpen(false)}
                        className={`${
                          pathname === c.search_link
                            ? "border-primary"
                            : "border-accent"
                        } flex flex-col items-center gap-2 bg-accent p-3 rounded-lg border`}
                      >
                        {c.img && (
                          <Image src={c.img} alt={c.name} width={50} height={50} />
                        )}
                        <p>{c.name}</p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Desktop */}
      {!isMobile && (
        <div className="sticky top-0 left-0 h-screen hidden lg:block">
          <aside className="min-w-[280px] bg-secondary px-5 py-7 h-full overflow-auto">
            <h2 className="text-2xl font-semibold mb-3">Menu</h2>
            <ul className="space-y-2 mb-6">
              <li><Link href="/cart">🛒 Cart</Link></li>
              <li><Link href="/wishlists">❤️ Wishlists</Link></li>
              <li><Link href="/checkout">💳 Checkout</Link></li>
            </ul>

            <h2 className="text-2xl font-semibold mb-3">Categories</h2>
            <div className="grid grid-cols-2 gap-3">
              {_categories.map((item) => (
                <Link
                  key={item.name}
                  href={item.search_link}
                  className={`${
                    pathname === item.search_link
                      ? "border-primary"
                      : "border-accent"
                  } flex flex-col items-center gap-2 bg-accent p-3 rounded-lg hover:text-primary border`}
                >
                  {item.img && (
                    <Image src={item.img} alt={item.name} width={50} height={50} />
                  )}
                  <p>{item.name}</p>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default SidebarTwo;
