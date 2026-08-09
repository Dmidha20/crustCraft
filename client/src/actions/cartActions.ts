import type { CartItem, Pizza, Variant } from "../modules/home/types";

export const addToCart =
  (pizza: Pizza, quantity: number, varient: Variant) =>
  (dispatch: any, getState: any) => {
    const cartItem: CartItem = {
      _id: pizza._id,
      name: pizza.name,
      image: pizza.image,
      varient,
      quantity,
      prices: pizza.prices,
      price: pizza.prices[0][varient] * quantity,
    };

    dispatch({
      type: "ADD_TO_CART",
      payload: cartItem,
    });

    const cartItems = getState().cartReducer.cartItems;

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  };
