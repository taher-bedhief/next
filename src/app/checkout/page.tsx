"use client";

import { useAppSelector } from "@/lib/hooks";
import { useSessionContext } from "@/context/SessionContext";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { CartItem as SliceCartItem } from "@/lib/features/cart/cartSlice";
import { CartItem } from "@/types/cart";

export default function CheckoutPage() {
  const { session, loading } = useSessionContext();
  // ✅ Correction : on utilise state.cart
  const cartItemsFromSlice: SliceCartItem[] = useAppSelector(
    (state) => state.cart.cartItems
  );

  // 🔹 Convertir les items du slice vers le type externe
  const cartItems: CartItem[] = cartItemsFromSlice.map((item) => ({
    productId: item._id,
    title: item.title,
    price: item.price,
    quantity: item.quantity,
    image: item.image || "/placeholder.jpg", // ✅ valeur par défaut pour éviter undefined
    selectedColor: item.selectedColor,
    selectedSize: item.selectedSize,
  }));

  if (loading) return <p className="text-center py-20">Loading...</p>;

  if (!session?.authenticated) {
    return (
      <div className="container py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">
          You must be logged in to checkout
        </h2>
        <a
          href="/login?redirect=/checkout"
          className="text-blue-600 underline"
        >
          Login to Checkout
        </a>
      </div>
    );
  }

  return (
    <div className="container py-10 flex flex-col md:flex-row gap-8">
      {/* LEFT : Checkout Form */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold mb-4">Checkout</h1>
        {cartItems.length === 0 ? (
          <p className="text-center py-6">
            Your checkout items will appear here...
          </p>
        ) : (
          <CheckoutForm cartItems={cartItems} />
        )}
      </div>
    </div>
  );
}
