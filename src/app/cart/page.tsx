"use client";

import { useAppSelector, useAppDispatch } from "@/lib/hooks";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from "@/lib/features/cart/cartSlice";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useSessionContext } from "@/context/SessionContext";
import Image from "next/image";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const { cartItems, total } = useAppSelector((s) => s.cart);
  const { session } = useSessionContext();
  const router = useRouter();

  const handleCheckout = () => {
    if (!session?.authenticated) {
      router.push("/login?redirect=/checkout");
    } else {
      router.push("/checkout");
    }
  };

  if (!cartItems.length) {
    return <p className="text-center py-20">🛒 Your cart is empty</p>;
  }

  return (
    <div className="container py-10 space-y-6">
      <h1 className="text-2xl font-bold mb-4">My Cart</h1>

      {/* ✅ Desktop table */}
      <div className="hidden md:block">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="p-3 text-left">Product</th>
              <th className="p-3 text-center">Quantity</th>
              <th className="p-3 text-center">Price</th>
              <th className="p-3 text-center">Total</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item._id} className="border-b">
                <td className="p-3 flex items-center gap-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={60}
                    height={60}
                    className="rounded-md"
                  />
                  <div>
                    <h2 className="font-semibold">{item.title}</h2>
                    {item.selectedColor && (
                      <p className="text-xs">Color: {item.selectedColor}</p>
                    )}
                    {item.selectedSize && (
                      <p className="text-xs">Size: {item.selectedSize}</p>
                    )}
                  </div>
                </td>
                <td className="p-3 text-center">
                  <div className="flex justify-center items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() => dispatch(decrementQuantity(item._id))}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </Button>
                    <span>{item.quantity}</span>
                    <Button
                      variant="outline"
                      onClick={() => dispatch(incrementQuantity(item._id))}
                    >
                      +
                    </Button>
                  </div>
                </td>
                <td className="p-3 text-center">${item.price.toFixed(2)}</td>
                <td className="p-3 text-center">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
                <td className="p-3 text-center">
                  <Button
                    variant="destructive"
                    onClick={() => dispatch(removeFromCart(item._id))}
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Mobile cards */}
      <div className="grid gap-4 md:hidden">
        {cartItems.map((item) => (
          <div
            key={item._id}
            className="border rounded-lg p-4 flex flex-col gap-3"
          >
            <div className="flex items-center gap-4">
              <Image
                src={item.image}
                alt={item.title}
                width={80}
                height={80}
                className="rounded-md"
              />
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="text-sm text-gray-500">
                  Price: ${item.price.toFixed(2)}
                </p>
                {item.selectedColor && (
                  <p className="text-xs">Color: {item.selectedColor}</p>
                )}
                {item.selectedSize && (
                  <p className="text-xs">Size: {item.selectedSize}</p>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => dispatch(decrementQuantity(item._id))}
                  disabled={item.quantity <= 1}
                >
                  -
                </Button>
                <span>{item.quantity}</span>
                <Button
                  variant="outline"
                  onClick={() => dispatch(incrementQuantity(item._id))}
                >
                  +
                </Button>
              </div>
              <p className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>

            <Button
              variant="destructive"
              onClick={() => dispatch(removeFromCart(item._id))}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>

      {/* ✅ Total + actions */}
      <div className="mt-6 flex justify-between items-center">
        <h2 className="text-xl font-bold">Total: ${total.toFixed(2)}</h2>
        <div className="flex gap-4">
          <Button variant="destructive" onClick={() => dispatch(clearCart())}>
            Clear Cart
          </Button>
          <Button onClick={handleCheckout}>
            {session?.authenticated ? "Proceed to Checkout" : "Login to Checkout"}
          </Button>
        </div>
      </div>
    </div>
  );
}
