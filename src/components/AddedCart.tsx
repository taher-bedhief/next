"use client";

import { useAppSelector, useAppDispatch } from "@/lib/hooks";
import { removeFromCart, toggleCart } from "@/lib/features/cart/cartSlice";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";

const AddedCart = () => {
  const dispatch = useAppDispatch();
  // ✅ Correction : on utilise state.cart
  const { cartItems, isCartOpen } = useAppSelector((state) => state.cart);

  if (!isCartOpen) return null; // Ne rien afficher si le panier est fermé

  const handleRemove = (id: string) => {
    dispatch(removeFromCart(id));
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg z-50 p-4 flex flex-col">
      {/* Bouton fermer */}
      <div className="flex justify-end">
        <Button variant="outline" onClick={() => dispatch(toggleCart())}>
          Close
        </Button>
      </div>

      <h2 className="text-xl font-bold my-4">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center py-10">Your cart is empty</p>
      ) : (
        <div className="flex-1 overflow-y-auto">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center py-2 border-b"
            >
              <div className="flex gap-3 items-center">
                <Image
                  src={item.image || "/placeholder.jpg"}
                  alt={item.title}
                  width={50}
                  height={50}
                  className="rounded"
                />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">
                    ${item.price} × {item.quantity}
                  </p>
                </div>
              </div>

              <Button
                variant="default"
                size="sm"
                onClick={() => handleRemove(item._id)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="mt-4">
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total:</span>
            <span>${totalPrice}</span>
          </div>
          <Link href="/checkout">
            <Button className="w-full">Go to Checkout</Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default AddedCart;
