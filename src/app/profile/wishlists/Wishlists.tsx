"use client";

import { useAppSelector } from "@/lib/hooks";
import { CartItem } from "@/lib/features/cart/cartSlice";
import Image from "next/image"; // ✅ import

const WishlistsPage = () => {
  const wishlistItems = useAppSelector((state) => state.cart.wishlistItems);

  if (wishlistItems.length === 0) {
    return <p>No wishlist items</p>;
  }

  return (
    <div>
      {wishlistItems.map((product: CartItem) => (
        <div key={product._id}>
          <h3>{product.title}</h3>
          {/* ✅ utiliser Image */}
          <Image
            src={product.image || "/placeholder.jpg"}
            alt={product.title}
            width={200}
            height={200}
            className="rounded-md"
          />
          <p>{product.price} $</p>
        </div>
      ))}
    </div>
  );
};

export default WishlistsPage;
