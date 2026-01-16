export interface CartItem {
  productId: string;     
  title: string;
  price: number;
  quantity: number;
  image: string;        
  selectedColor?: string;
  selectedSize?: string;
}
