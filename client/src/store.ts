import { applyMiddleware, combineReducers, createStore } from "redux";
import { getAllPizzasReducer } from "./reducers/pizzaReducers";
import { composeWithDevTools } from "@redux-devtools/extension";
import { thunk } from "redux-thunk";
import { addToCartReducer } from "./reducers/cartReducer";

const rootReducer = combineReducers({
  pizzaReducer: getAllPizzasReducer,
  cartReducer: addToCartReducer
});

const cartItemsFromStorage = localStorage.getItem('cartItems');
const cartItems = cartItemsFromStorage ? JSON.parse(cartItemsFromStorage) : [];

const initialState = {
  cartReducer: {
    cartItems,
  },
};

const composeEnhancer = composeWithDevTools({});

const store = createStore(
  rootReducer,
  initialState,
  composeEnhancer(applyMiddleware(thunk)),
);

export default store;
