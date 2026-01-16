"use client";

import { useState, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/lib/hooks";
import { addToCart, removeFromCart, CartItem } from "@/lib/features/cart/cartSlice";
import { AllProduct } from "@/types/product";
import { Button } from "./ui/button";
import { FaShoppingCart } from "react-icons/fa";

type AddToCartWrapperProps = {
  product: AllProduct;
  btnStyle?: "style-1" | "style-2" | "style-3" | "style-4" | "withoutCounter";
};

const AddToCartBtnWrapper = ({
  product,
  btnStyle = "style-1",
}: AddToCartWrapperProps) => {
  const dispatch = useAppDispatch();
  const { cartItems } = useAppSelector((state) => state.cart);

  const [addedItem, setAddedItem] = useState<CartItem | undefined>(undefined);
  const [countValue, setCountValue] = useState<number>(1);

  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);

  const [disableBtn, setDisableBtn] = useState(true);

  // Vérifie si le produit est déjà dans le panier
  useEffect(() => {
    const item = cartItems.find((i) => i._id === product._id);
    setAddedItem(item);
    if (item) {
      setCountValue(item.quantity); // synchroniser la quantité affichée
    }
  }, [cartItems, product._id]);

  // Désactiver le bouton si clothing sans color/size
  useEffect(() => {
    if (product.shop_category === "clothing") {
      setDisableBtn(!(selectedColor && selectedSize));
    } else {
      setDisableBtn(false);
    }
  }, [selectedColor, selectedSize, product.shop_category]);

  const handleAddToCart = () => {
    if (product.shop_category === "clothing" && (!selectedColor || !selectedSize)) {
      alert("Please select color and size");
      return;
    }

    const cartItem: CartItem = {
      _id: product._id,
      title: product.title,
      price: product.price,
      quantity: countValue,
      image: product.image?.[0] || "/placeholder.jpg",
      selectedColor,
      selectedSize,
    };

    if (addedItem) {
      // Mise à jour → on retire puis on ajoute avec la nouvelle quantité
      dispatch(removeFromCart(product._id));
      dispatch(addToCart(cartItem));
    } else {
      dispatch(addToCart(cartItem));
    }
  };

  return (
    <div>
      {btnStyle === "withoutCounter" ? (
        <Button onClick={handleAddToCart} disabled={disableBtn}>
          <FaShoppingCart className="mr-2" />
          {addedItem ? "Added" : "Add to cart"}
        </Button>
      ) : (
        <>
          {!addedItem ? (
            <Button onClick={handleAddToCart} disabled={disableBtn}>
              <FaShoppingCart className="mr-2" />
              Add To Cart
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                onClick={() => setCountValue((prev) => Math.max(prev - 1, 1))}
                disabled={countValue <= 1}
              >
                -
              </Button>
              <span>{countValue}</span>
              <Button onClick={() => setCountValue((prev) => prev + 1)}>+</Button>
              <Button onClick={handleAddToCart}>Update Cart</Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AddToCartBtnWrapper;
