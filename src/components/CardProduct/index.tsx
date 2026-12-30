import { useContext } from "react";
import { CartContext } from "../../context/cartContext";



export interface PetProducts {
  id: number,
  title: string,
  description: string,
  price: number,
  cover: string
}


export default function CardProduct(product: PetProducts) {

  const { addItemCart } = useContext(CartContext);

  return (
    <div className="w-full flex flex-col rounded-md shadow-sm">

      <img
        src={product.cover}
        alt={product.title}
        className="w-full h-56 object-contain p-4"
      />

      <div className="flex flex-col flex-1 gap-2 p-4">
        <h2>{product.title}</h2>

        <div className="mt-auto flex flex-col gap-2">
          <h3 className="font-bold text-2xl">
            {product.price.toLocaleString("pt-BR", {
              style: 'currency',
              currency: 'BRL'
            })}</h3>
          <h3>Entrega GRÁTIS em até 7 dias</h3>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-md cursor-pointer hover:opacity-90"
            onClick={() => addItemCart(product)}
          >
            Adicionar ao carrinho
          </button>
        </div>
      </div>

    </div>

  )

}