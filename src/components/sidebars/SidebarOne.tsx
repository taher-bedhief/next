"use client";

import categories from "@/data/categories.json";
import { AnimatePresence, Variants, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { RiMenuFoldLine } from "react-icons/ri";
import { Button } from "../ui/button";
import Image from "next/image";
import SearchBar from "../SearchBar";

const ContainerVariants: Variants = { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } };
const itemVariants: Variants = { hidden: { opacity: 0, x: "-100%" }, visible: { opacity: 1, x: 0 }, exit: { opacity: 0, x: "-100%" } };
const item: Variants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 }, exit: { opacity: 0, x: "100%" } };

type SidebarOneProps = { isMobile?: boolean };
type CategoriesType = { name: string; search_link: string; img?: string; subcategories?: { name: string; search_link: string }[] }[];

const SidebarOne = ({ isMobile = false }: SidebarOneProps) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const handleActiveCategory = (category: string) => {
    setActiveCategory(category !== activeCategory ? category : "");
  };

  const _categories: CategoriesType =
    Object.entries(categories.categories).find((c) => pathname.includes(c[0]))?.[1] || [];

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
              <motion.div className="fixed top-0 left-0 h-screen z-50 w-full" variants={ContainerVariants} initial="hidden" animate="visible" exit="exit">
                <div className="fixed top-0 left-0 w-full h-screen bg-black/60" onClick={() => setOpen(false)} />
                <motion.div variants={itemVariants} className="max-w-[280px] bg-secondary px-5 py-7 h-full overflow-auto">
                  <h2 className="text-2xl font-semibold">Menu</h2>
                  <ul className="mt-5 space-y-2">
                    <li><Link href="/cart">🛒 Cart</Link></li>
                    <li><Link href="/wishlists">❤️ Wishlists</Link></li>
                    <li><Link href="/checkout">💳 Checkout</Link></li>
                  </ul>
                  <h2 className="text-2xl font-semibold mt-6">Categories</h2>
                  <ul className="mt-5">
                    {_categories.map((category) => (
                      <motion.li variants={item} key={category.name}>
                        <Link href={category.search_link} onClick={() => setOpen(false)}>{category.name}</Link>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Desktop */}
      {!isMobile && (
        <div className="sticky top-0 left-0 h-screen hidden lg:block">
          <aside className="min-w-[250px] bg-secondary px-5 py-7 h-full overflow-auto">
            <h2 className="text-2xl font-semibold">Menu</h2>
            <ul className="mt-5 space-y-2">
              <li><Link href="/cart">🛒 Cart</Link></li>
              <li><Link href="/wishlists">❤️ Wishlists</Link></li>
              <li><Link href="/checkout">💳 Checkout</Link></li>
            </ul>
            <h2 className="text-2xl font-semibold mt-6">Categories</h2>
            <ul className="mt-5">
              {_categories.map((category) => (
                <li key={category.search_link}>
                  <Link href={category.search_link}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}
    </>
  );
};

export default SidebarOne;
