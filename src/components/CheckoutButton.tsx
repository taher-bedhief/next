"use client";

import { useAppSelector } from "@/lib/hooks";
import Link from "next/link";
import { Button } from "./ui/button";

const CheckoutButton = () => {
  // ✅ Correction : on utilise state.auth (et non state.authSlice)
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return isAuthenticated ? (
    <Link href="/checkout">
      <Button>Proceed to Checkout</Button>
    </Link>
  ) : (
    <Link href="/login">
      <Button variant="outline">Login to Checkout</Button>
    </Link>
  );
};

export default CheckoutButton;
