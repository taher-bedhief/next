"use client";

import { removeFromCart, CartItem } from "@/lib/features/cart/cartSlice";
import { useAppDispatch } from "@/lib/hooks";
import { totalPrice } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

interface OrderSummeryProps {
  cartItems: CartItem[];
  shippingData: Record<string, any>;
  billingData: Record<string, any>;
}

const OrderSummery = ({
  cartItems,
  shippingData,
  billingData,
}: OrderSummeryProps) => {
  const dispatch = useAppDispatch();

  const placeOrder = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!shippingData || !billingData) {
      alert("Please fill shipping and billing addresses!");
      return;
    }

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            productId: item._id, // On utilise _id du slice
            quantity: item.quantity,
            price: item.price,
          })),
          shippingAddress: shippingData,
          billingAddress: billingData,
          total: totalPrice(cartItems) + 20, // Shipping & tax
        }),
      });

      if (!res.ok) {
        alert("Failed to place order.");
        return;
      }

      // Vider le panier après la commande
      cartItems.forEach((item) => dispatch(removeFromCart(item._id)));

      alert("Order placed successfully!");
      window.location.href = "/checkout/success"; // Page succès
    } catch (err) {
      console.error(err);
      alert("Error placing order.");
    }
  };

  return (
    <div className="border rounded p-4 space-y-4">
      <h3 className="text-xl font-bold">Your Items</h3>

      {cartItems.length === 0 && (
        <p className="text-center py-6">Your cart is empty</p>
      )}

      {cartItems.map((item) => (
        <div
          key={item._id} // ✅ utiliser _id du slice
          className="flex justify-between items-center py-2 border-b"
        >
          <div className="flex gap-3">
            <Image
              src={item.image || "/placeholder.jpg"}
              alt={item.title}
              width={50}
              height={50}
              className="rounded"
            />
            <div>
              <Link
                href={`/products/${item._id}`} // ✅ _id cohérent
                className="font-medium hover:text-primary"
              >
                {item.title}
              </Link>
              <p className="text-sm text-muted-foreground">
                ${item.price} × {item.quantity}
              </p>
            </div>
          </div>
        </div>
      ))}

      <div className="space-y-2 mt-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${totalPrice(cartItems)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>$10</span>
        </div>
        <div className="flex justify-between">
          <span>Tax</span>
          <span>$10</span>
        </div>
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>${totalPrice(cartItems) + 20}</span>
        </div>
      </div>

      <Button
        className="w-full mt-4"
        onClick={placeOrder}
        disabled={cartItems.length === 0}
      >
        Place Order
      </Button>
    </div>
  );
};

export default OrderSummery;
