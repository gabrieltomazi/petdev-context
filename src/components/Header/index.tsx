import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router";

import { CartContext } from "../../context/cartContext";
import { useContext } from "react";
import { MdOutlinePets } from "react-icons/md";


export default function Header() {

  const { cartAmount } = useContext(CartContext);

  return (
    <div className="flex justify-between bg-blue-600 text-white py-6 px-48">
      <Link to={"/"} className="flex justify-center items-center gap-2 font-bold text-2xl">
        <MdOutlinePets />
        PetDev
      </Link>

      <Link to={"/cart"} className="relative">
        <FaShoppingCart size={24} />
        {cartAmount > 0 && (
          <span className="absolute -top-2 -right-2 bg-sky-400 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {cartAmount}
          </span>
        )}
      </Link>


    </div>
  )


}