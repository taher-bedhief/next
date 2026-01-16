"use client";

import { useAppDispatch } from "@/lib/hooks";
import { addToCart } from "@/lib/features/cart/cartSlice";
import { Button } from "@/components/ui/button";

export default function SingleProductClient({ product }: { product: SingleProductType }) {
  const dispatch = useAppDispatch();

  return (
    <div className="container py-10">
      <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
      <p className="mb-2">${product.price}</p>
      <Button
        variant="default"
        onClick={() =>
          dispatch(
            addToCart({
              _id: product._id,
              title: product.title,
              price: product.price,
              image: product.image[0], 
              quantity: 1,
              selectedColor: undefined, 
              selectedSize: undefined,  
            })
          )
        }
      >
        Add To Cart
      </Button>
    </div>
  );
}
