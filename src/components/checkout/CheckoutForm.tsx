"use client";

import { useState } from "react";
import { CartItem } from "@/types/cart";
import { toast } from "react-hot-toast";

type CheckoutFormProps = {
  cartItems: CartItem[];
};

export default function CheckoutForm({ cartItems }: CheckoutFormProps) {
  const [shippingData, setShippingData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const [billingData, setBillingData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  // 🔢 Calcul du total
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!shippingData.fullName || !billingData.fullName) {
      toast.error("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Exemple payload order (PRO)
    const orderPayload = {
      items: cartItems.map(item => ({
        productId: item.productId,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
      })),
      shippingAddress: shippingData,
      billingAddress: billingData,
      total,
    };

    console.log("Creating order with:", orderPayload);
    toast.success(`Commande prête ! Total: $${total.toFixed(2)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Shipping */}
      <fieldset className="border p-4 rounded">
        <legend className="font-semibold">Shipping Address</legend>

        {(
          ["fullName", "email", "address", "city", "postalCode", "country"] as const
        ).map((field) => (
          <input
            key={field}
            type={field === "email" ? "email" : "text"}
            placeholder={field.replace(/([A-Z])/g, " $1").trim()}
            className="input"
            value={shippingData[field]}
            onChange={(e) =>
              setShippingData({ ...shippingData, [field]: e.target.value })
            }
          />
        ))}
      </fieldset>

      {/* Billing */}
      <fieldset className="border p-4 rounded">
        <legend className="font-semibold">Billing Address</legend>

        {(
          ["fullName", "email", "address", "city", "postalCode", "country"] as const
        ).map((field) => (
          <input
            key={field}
            type={field === "email" ? "email" : "text"}
            placeholder={field.replace(/([A-Z])/g, " $1").trim()}
            className="input"
            value={billingData[field]}
            onChange={(e) =>
              setBillingData({ ...billingData, [field]: e.target.value })
            }
          />
        ))}
      </fieldset>

      <div className="text-right font-bold text-lg">
        Total: ${total.toFixed(2)}
      </div>

      <button
        type="submit"
        className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
      >
        Place Order
      </button>
    </form>
  );
}
