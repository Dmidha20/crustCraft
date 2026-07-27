export type Variant = "small" | "medium" | "large";

export interface Pizza {
  name: string;
  varients: Variant[];
  prices: {
    small: number;
    medium: number;
    large: number;
  }[];
  category: string;
  image: string;
  description: string;
}
