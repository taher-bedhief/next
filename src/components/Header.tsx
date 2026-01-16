"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/lib/store";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { removeFromCart } from "@/lib/features/cart/cartSlice";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Header() {
  const { cartItems, total } = useSelector((state: RootState) => state.cartSlice);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);

 
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="flex justify-between items-center p-4 bg-secondary shadow-md relative">
      <Link href="/" className="text-xl font-bold">
        🛍️ MyShop
      </Link>

      <div className="flex items-center gap-4" ref={dropdownRef}>
        {/* Cart icon with badge */}
        <button
          className="relative text-2xl"
          onClick={() => setOpen((prev) => !prev)}
        >
          🛒
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5">
              {totalItems}
            </span>
          )}
        </button>

        {/* Dropdown mini-cart with fade/slide animation */}
        <div
          className={`absolute right-4 top-14 w-80 bg-white shadow-lg rounded-md p-4 z-50 transform transition-all duration-300 ease-in-out ${
            open
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <h3 className="font-semibold mb-2">Cart Preview</h3>
          {cartItems.length === 0 ? (
            <p className="text-sm text-gray-500">Your cart is empty</p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between border-b pb-2"
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={40}
                      height={40}
                      className="rounded-md"
                    />
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-gray-500">
                        {item.quantity} × ${item.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => dispatch(removeFromCart(item._id))}
                  >
                    ✕
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-3 flex justify-between items-center">
            <span className="font-semibold">Total: ${total.toFixed(2)}</span>
            <Link href="/cart">
              <Button size="sm">View Cart</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
