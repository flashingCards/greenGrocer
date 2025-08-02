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

export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    password?: string; // Make password optional for security reasons when handling user object
}
