export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
};

export type CartItem = Product & { quantity: number };
