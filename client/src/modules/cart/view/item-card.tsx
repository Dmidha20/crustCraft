import { useDispatch } from "react-redux";
import type { CartItem } from "../../home/types";
import { addToCart, deleteFromCart } from "../../../actions/cartActions";

type itmeProps = {
  item: CartItem;
};

const ItemCard = ({ item }: itmeProps) => {
  const dispatch: any = useDispatch();

  const handleAddQty = () => {
    if (item.quantity < 10) {
      dispatch(addToCart(item, item.quantity + 1, item.varient));
    }
  };
  const handleDecQty = () => {
    if (item.quantity > 1) {
      dispatch(addToCart(item, item.quantity - 1, item.varient));
    }
  };
  const handleRemove = () => {
    dispatch(deleteFromCart(item));
  };
  return (
    <div className="border-b border-gray-200 px-5 py-4">
      <div className="flex gap-5">
        {/* Image */}
        <div className="h-40 w-40 shrink-0 overflow-hidden rounded-xl">
          <img
            src={item.image}
            alt="Pizza image"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-1 flex-col min-w-0">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{item.name}</h2>

            {/* <p className="mt-1 max-w-md text-sm leading-5 text-gray-500">
              Classic Delight with 100% real mozzarella cheese and fresh basil
            </p> */}

            <p className="mt-2 text-sm font-medium text-gray-700">
              {item.varient}
            </p>

            <p className="mt-3 text-sm font-medium text-green-600">In Stock</p>
          </div>

          {/* Bottom */}
          <div className="mt-auto flex items-center justify-between pt-4">
            {/* Quantity */}
            <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
              <button
                className="px-4 py-2 text-lg hover:bg-gray-100"
                onClick={handleDecQty}
              >
                −
              </button>

              <span className="px-4 py-2 text-sm font-medium">
                {item.quantity}
              </span>

              <button
                className="px-4 py-2 text-lg hover:bg-gray-100"
                onClick={handleAddQty}
              >
                +
              </button>
            </div>

            {/* Price + Delete */}
            <div className="flex items-center gap-6">
              <p className="text-xl font-bold text-gray-900">₹{item.price}</p>

              <button
                className="text-sm font-medium text-red-500 hover:text-red-600"
                onClick={handleRemove}
              >
                🗑 Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { ItemCard };
