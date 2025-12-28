import { useEffect, useMemo, useState } from "react";
import { db } from "../data/db";
import { CartItem, Guitarra } from "../types";

export const useCart = () => {


    const valueInitial = () : CartItem[] => {
        const localStorageCart = localStorage.getItem('cart');
        //.parse para combertirlo en arreglo ya que antes lo convertimos en stringfy
         return localStorageCart? JSON.parse(localStorageCart) : []
       
    }



    const [data] = useState(db)
    const [cart, setCart] = useState(valueInitial)

    //como el local storage es asincrono usamos un usEefect para que se grabe en el local cada que cambia el carrito
    useEffect(() => {

        localStorage.setItem('cart', JSON.stringify(cart));

    }, [cart])


    //el state es inmutable entonces se debe copiar en una nueva constatente el cart para no romper las reglas

    //si se le pone funcion no lleva => 
    //finIndex regresa -1 si no existe en el arreglo y si existe regresa la posicion en que se encuentra
    //se le llam items porque puede que se vendan mas cosas en la tienda
    function addToCart(items: Guitarra) {
        const itemExists = cart.findIndex(guitarra => guitarra.id === items.id)

        if (itemExists > -1) {//existe en el carrito
            if (cart[itemExists].quantity > 4) return;
            const updateCart = [...cart]
            updateCart[itemExists].quantity++
            setCart(updateCart)
            console.log('ya existe')
        }
        else {
            const newItem : CartItem = {...items, quantity: 1}
            setCart([...cart, newItem])
        }
    }


    function removeFromCart(id: Guitarra['id']) {
        setCart((cart) => cart.filter(guitarra => guitarra.id !== id))
    }



    function increaseQuantity(id: Guitarra['id']) {
        const updatedCart = cart.map((guitarra => {
            if (guitarra.id === id) {
                return {
                    ...guitarra,
                    quantity: guitarra.quantity + 1
                }
            }
            return guitarra
        }))

        setCart(updatedCart)
    }
 


    function decrementQuantity(id: Guitarra['id']) {
        const deleCart = cart.map(guitarra => {
            if (guitarra.id === id && guitarra.quantity > 1) {
                return {
                    ...guitarra,
                    quantity: guitarra.quantity - 1
                }
            }
            return guitarra
        })
        setCart(deleCart)
    }



    function vaciarCarrito() {
        setCart([])
    }


    const isEmpty = useMemo(() => cart?.length === 0, [cart])
    const cartTotal = useMemo(() => cart?.reduce((total, guitarra) => total + (guitarra.price * guitarra.quantity), 0), [cart])


    return {
        cart,
        data,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decrementQuantity,
        vaciarCarrito,
        isEmpty,
        cartTotal
    }
}
