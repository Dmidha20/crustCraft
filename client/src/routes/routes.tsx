import { createBrowserRouter } from "react-router-dom";
import { PATH_DASHBOARD } from "./paths";
import { HomePage } from "../modules/home";
import { CartPage } from "../modules/cart/view/cart-page";
import { Layout } from "../components/layout";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: PATH_DASHBOARD.root,
        element: <HomePage />,
      },
      {
        path: PATH_DASHBOARD.cart,
        element: <CartPage />,
      },
    ],
  },
]);
