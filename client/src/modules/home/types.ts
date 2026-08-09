export type Variant = "small" | "medium" | "large";

export interface PriceMap {
  small: number;
  medium: number;
  large: number;
}

export interface Pizza {
  _id: string;
  name: string;
  varients: Variant[];
  prices: PriceMap[];
  category: string;
  image: string;
  description: string;
}

export interface CartItem {
  _id: string;
  name: string;
  image: string;
  varient: Variant;
  quantity: number;
  prices: PriceMap[];
  price: number;
}