export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  description: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
