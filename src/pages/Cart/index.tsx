import { useContext, useState } from "react";
import { CartContext } from "../../context/cartContext";
import { Link } from "react-router";
import { toast } from "react-toastify";



export default function Cart() {

  const { cart, total, addItemCart, removeItemCart, clearCart } = useContext(CartContext);

  const [orderFinished, setOrderFinished] = useState(false);

  function handleCheckout() {
    clearCart();
    setOrderFinished(true);
    toast.success("Compra realizada com sucesso!")
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="font-bold text-2xl text-center mb-8">
        Meu Carrinho
      </h1>

      {orderFinished && (
        <div className="mb-6 rounded-md bg-green-100 border border-green-400 text-green-800 px-4 py-3 text-center font-medium">
          Compra realizada com sucesso! Obrigado por comprar na PetShop.
        </div>
      )}

      {cart.length === 0 ? (
        <div className="text-center space-y-4">
          <h2 className="text-lg font-medium text-gray-700">
            Ops, seu carrinho está vazio...
          </h2>
          <p className="text-gray-500">Adicione produtos no seu carrinho</p>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md cursor-pointer hover:opacity-90"
          >
            Acessar a loja
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <section
              key={item.id}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gray-200 pb-4"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.cover}
                  alt={item.title}
                  className="w-24 h-24 object-contain"
                />

                <div>
                  <h2 className="font-semibold text-gray-800">{item.title}</h2>
                  <p className="text-sm text-gray-500">
                    Preço:{" "}
                    {item.price.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => removeItemCart(item)}
                    className="bg-slate-600 text-white font-bold w-8 h-8 rounded flex items-center justify-center cursor-pointer hover:opacity-90"
                  >
                    -
                  </button>

                  <span className="font-medium w-6 text-center">
                    {item.amount}
                  </span>

                  <button
                    onClick={() => addItemCart(item)}
                    className="bg-slate-600 text-white font-bold w-8 h-8 rounded flex items-center justify-center cursor-pointer hover:opacity-90"
                  >
                    +
                  </button>
                </div>

                <strong className="text-gray-900 min-w-28 text-right">
                  SubTotal:{" "}
                  {item.total.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </strong>
              </div>
            </section>
          ))}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <Link
              to="/"
              className="text-blue-600 hover:underline font-medium"
            >
              Continuar comprando
            </Link>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <p className="font-bold text-xl text-gray-900">
                Total: {total}
              </p>

              <button
                onClick={handleCheckout}
                className="bg-green-600 text-white font-semibold px-6 py-2 rounded-md cursor-pointer hover:bg-green-700 transition"
              >
                Finalizar compra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )

}