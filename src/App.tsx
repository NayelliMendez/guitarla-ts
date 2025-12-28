

import { Guitar } from "./components/Guitar"
import { Header } from "./components/Header"
import { useCart } from "./hooks/useCart"

function App() {

  //todo se debe desestructurar del misno sin importar donde se use y se manda por los componenetes para no crear nuevos carritos
 const {cart, data, addToCart, removeFromCart, increaseQuantity, decrementQuantity, vaciarCarrito, isEmpty, cartTotal} = useCart()

  return (
    <>
      <Header cart={cart} removeFromCart={removeFromCart} increaseQuantity={increaseQuantity} decrementQuantity={decrementQuantity} vaciarCarrito={vaciarCarrito} isEmpty={isEmpty} cartTotal={cartTotal} />


      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            data.map((guitarra) => (
              <Guitar key={guitarra.id} guitarra={guitarra} addToCart={addToCart} />
            )

            )
          }


        </div>
      </main>


      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
      </footer>

    </>
  )

}
export default App

