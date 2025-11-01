export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  color?: string;
  size?: string;
  artNo?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface FilterState {
  gender?: string;
  color?: string;
  priceRange?: string;
  size?: string;
}

