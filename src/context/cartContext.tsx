import { createContext, useState, type ReactNode } from "react"
import type { PetProducts } from "../components/CardProduct"
import { toast } from "react-toastify"

interface CartProps extends PetProducts {
  amount: number,
  total: number,

}

interface CartContextData {
  cart: CartProps[],
  cartAmount: number,
  addItemCart: (newItem: PetProducts) => void
  removeItemCart: (product: CartProps) => void
  clearCart: () => void
  total: string;
}

interface CartProviderProps {
  children: ReactNode
}

export const CartContext = createContext({} as CartContextData);

export default function CartProvider({ children }: CartProviderProps) {

  const [cart, setCart] = useState<CartProps[]>([]);

  const total = cart
    .reduce((acc, item) => acc + item.total, 0)
    .toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  function addItemCart(newItem: PetProducts) {
    const indexItem = cart.findIndex((item) => item.id === newItem.id)
    if (indexItem !== -1) {
      const cartList = [...cart]
      cartList[indexItem].amount += 1;
      cartList[indexItem].total = cartList[indexItem].amount * cartList[indexItem].price
      setCart(cartList);
      toast.success("Produto adicionado ao carrinho!")
      return
    }
    const data = {
      ...newItem,
      amount: 1,
      total: newItem.price
    }
    setCart([...cart, data])
    toast.success("Produto adicionado ao carrinho!")
  }

  function removeItemCart(product: CartProps) {
    const indexItem = cart.findIndex((item) => item.id === product.id)

    if (cart[indexItem]?.amount > 1) {
      const cartList = [...cart]
      cartList[indexItem].amount -= 1
      cartList[indexItem].total = cartList[indexItem].amount * cartList[indexItem].price
      setCart(cartList);
      return
    }

    const removeItem = cart.filter((item) => item.id !== product.id)
    setCart(removeItem)
    toast.info("Produto removido do carrinho.");
  }

  function clearCart() {
    setCart([])
  }


  return (
    <CartContext.Provider
      value={{
        cart,
        cartAmount: cart.length,
        addItemCart,
        removeItemCart,
        clearCart,
        total
      }}
    >
      {children}
    </CartContext.Provider >
  )
}

