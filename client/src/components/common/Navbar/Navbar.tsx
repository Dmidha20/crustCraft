import { useSelector } from "react-redux";
import { PATH_DASHBOARD } from "../../../routes";
import { Link } from "react-router-dom";

const Navbar = () => {
  const cartState = useSelector((state: any) => state.cartReducer);
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md ">
      <Link to={PATH_DASHBOARD.root} className="text-xl font-semibold">
        🍕CrustCraft
      </Link>

      <ul className="flex  gap-4">
        <li>
          <button>Login</button>
        </li>

        <li>
          <Link to={PATH_DASHBOARD.cart}>
            Cart {cartState.cartItems.length}
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export { Navbar };
