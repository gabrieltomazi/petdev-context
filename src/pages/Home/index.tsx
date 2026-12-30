import { useEffect, useState } from "react";
import type { PetProducts } from "../../components/CardProduct";
import CardProduct from "../../components/CardProduct";
import { toast } from "react-toastify";




export default function Home() {

  const [products, setProducts] = useState<PetProducts[] | []>([]);


  useEffect(() => {
    async function fetchProduct() {
      try {
        const apiUrl = import.meta.env.DEV
          ? "http://localhost:3000/products"
          : "/api/products"
        const response = await fetch(apiUrl)
        if (!response.ok) {
          throw new Error("Erro ao buscar produtos")
        }
        const productsFetch = await response.json();
        setProducts(productsFetch)

      } catch (err) {
        toast.error("Não foi possível carregar os produtos.");
      }
    }
    fetchProduct();
  }, [])

  return (
    <main>
      <h1 className="text-center font-bold text-2xl my-8">
        Todos os produtos {""}
        <span className="font-medium text-sm">({products.length} produtos)</span>
      </h1>



      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <CardProduct
            key={product.id}
            {...product}
          />
        ))}
      </section>

    </main>
  )

}