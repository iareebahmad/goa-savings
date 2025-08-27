export interface User {
  id: string;
  email: string;
  name: string;
  budget: number;
  monthlySpent: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  prices: {
    blinkit?: number;
    zepto?: number;
    amazonFresh?: number;
    bigBasket?: number;
  };
  lowestPrice: number;
  bestStore: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Expense {
  id: string;
  date: string;
  amount: number;
  store: string;
  items: string[];
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}