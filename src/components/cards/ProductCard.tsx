import React from "react";
import CardOne from "./CardOne";
import CardTwo from "./CardTwo";
import CardThree from "./CardThree";
import CardFour from "./CardFour";
import BookCard from "./BookCard";
import { AllProduct } from "@/types/product";

export type ProductCardVariants =
  | "default"
  | "style-1"
  | "style-2"
  | "style-3"
  | "book-card";

type ProductCardProps = {
  variants?: ProductCardVariants;
  product: AllProduct;
};

const ProductCard = ({ variants = "default", product }: ProductCardProps) => {
  switch (variants) {
    case "style-1":
      return <CardOne {...product} />;

    case "style-2":
      return <CardTwo {...product} />;

    case "style-3":
      return <CardThree {...product} />;

    case "book-card":
      return <BookCard {...product} />;

    default:
      return <CardFour {...product} />;
  }
};

export default ProductCard;
