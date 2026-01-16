"use client";

import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  incrementQuantity,
  decrementQuantity,
  CartItem,
} from "@/lib/features/cart/cartSlice";
import { Button } from "./ui/button";

type CounterProps = {
  product: CartItem;
};

const Counter = ({ product }: CounterProps) => {
  const dispatch = useAppDispatch();
  const { cartItems } = useAppSelector((state) => state.cart);

  const addedItem = cartItems.find(
    (item) => item._id === product._id // ✅ utilise _id
  );

  const handleCount = (type: "increment" | "decrement") => {
    if (!addedItem) return;
    if (type === "increment") {
      dispatch(incrementQuantity(product._id)); // ✅ utilise _id
    } else {
      dispatch(decrementQuantity(product._id)); // ✅ utilise _id
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={() => handleCount("decrement")}
        disabled={!addedItem || addedItem.quantity <= 1}
      >
        -
      </Button>
      <span>{addedItem?.quantity || 0}</span>
      <Button onClick={() => handleCount("increment")}>+</Button>
    </div>
  );
};

export default Counter;
