"use client";

import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { addToWishlist, removeFromWishlist } from "@/lib/features/cart/cartSlice";
import { AllProduct } from "@/types/product";

type Props = {
  product: AllProduct;
};

const AddToWishlist = ({ product }: Props) => {
  const dispatch = useAppDispatch();

  const isInWishlist = useAppSelector((state) =>
    state.cart.wishlistItems.some((item) => item._id === product._id)
  );

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product._id));
    } else {
      dispatch(
        addToWishlist({
          _id: product._id,
          title: product.title,
          price: product.price,
          quantity: 1,
          image: product.image?.[0] || "/placeholder.jpg",
        })
      );
    }
  };

  return (
    <button
      onClick={handleToggleWishlist}
      className="wishlist-btn"
      title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
    >
      {isInWishlist ? "❤️ Remove" : "🤍 Add"}
    </button>
  );
};

export default AddToWishlist;
