import React, { createContext, useContext, useState } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
}

interface AppContextType {
  address: string;
  setAddress: (addr: string) => void;
  cart: CartItem[];
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartSubtotal: number;
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

// Usuarios simulados pre-registrados
const DEMO_USERS: (User & { password: string })[] = [
  { name: "Angel Loor", email: "angel@gmail.com", password: "123456", avatar: "AL" },
  { name: "María García", email: "maria@gmail.com", password: "123456", avatar: "MG" },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState("Av. Amazonas N32-65, Quito");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState(DEMO_USERS);

  const login = (email: string, password: string): boolean => {
    const found = registeredUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (found) {
      setUser({ name: found.name, email: found.email, avatar: found.avatar });
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    const exists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return false;
    const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const newUser = { name, email, password, avatar: initials };
    setRegisteredUsers(prev => [...prev, newUser]);
    setUser({ name, email, avatar: initials });
    return true;
  };

  const logout = () => setUser(null);

  const addItem = (item: Omit<CartItem, "qty">) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing && existing.qty > 1) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i));
      }
      return prev.filter((i) => i.id !== id);
    });
  };

  const clearCart = () => setCart([]);

  const cartSubtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartTotal = cartSubtotal + (cart.length > 0 ? 1.5 : 0);

  return (
    <AppContext.Provider
      value={{
        address,
        setAddress,
        cart,
        addItem,
        removeItem,
        clearCart,
        cartTotal,
        cartSubtotal,
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
