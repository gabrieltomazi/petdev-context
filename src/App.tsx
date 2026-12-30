import { BrowserRouter, Route, Routes } from "react-router"
import Home from "./pages/Home"
import Layout from "./layout"
import Cart from "./pages/Cart"
import CartProvider from "./context/cartContext"
import { ToastContainer } from "react-toastify"


function App() {

  return (
    <CartProvider>
      <ToastContainer autoClose={2500} position="bottom-right" />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />}></Route>
            <Route path="/cart" element={<Cart />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider >
  )
}

export default App
