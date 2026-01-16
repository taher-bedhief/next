"use client";

import { useAppDispatch } from "@/lib/hooks";
import { addToCart } from "@/lib/features/cart/cartSlice";
import { AllProduct } from "@/types/product";
import AddToWishlist from "./AddToWishlist";

type Props = {
  product: AllProduct;
};

const SingleProduct = ({ product }: Props) => {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    const cartItem = {
      _id: product._id,
      productId: product._id, 
      title: product.title,
      price: product.price,
      quantity: 1,
      image: product.image?.[0] || "/placeholder.jpg",
      selectedColor: undefined,
      selectedSize: undefined,
    };

    dispatch(addToCart(cartItem));
  };

  return (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">{product.title}</h1>
      <p className="text-sm text-muted-foreground">{product.description}</p>

      <button
        className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90"
        onClick={handleAddToCart}
      >
        Add to cart
      </button>

      <AddToWishlist product={product} />
    </div>
  );
};

export default SingleProduct;
