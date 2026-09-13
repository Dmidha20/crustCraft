import { useSelector } from "react-redux";
import { ItemCard } from "./item-card";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const cartState = useSelector((state: any) => state.cartReducer);
  const cartItems = cartState.cartItems;
  const subtotal = cartItems.reduce((total: number, item: any) => {
    return total + item.price;
  }, 0);
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Header */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2">
              <button
                className="text-2xl font-bold text-gray-700 cursor-pointer"
                onClick={() => navigate(-1)}
              >
                {"<"}
              </button>
              <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>

              <span className="text-lg text-gray-500">
                ({cartItems.length} items)
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Looks delicious! You're just a few clicks away from enjoying your
              meal.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Cart Items */}
            {cartItems.map((item: any) => {
              return (
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm  ">
                  <ItemCard item={item} />
                </div>
              );
            })}
            {/* Savings */}
            {/* <div className="mx-5 mb-5 rounded-xl bg-green-50 px-4 py-3">
              <p className="text-sm font-semibold text-green-700">
                ♡ Yay! You saved ₹118 on this order
              </p>
            </div> */}
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-5">
            {/* Order Summary */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

              {/* Price Details */}
              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">₹{subtotal}</span>
                </div>

                {/* <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Fee</span>
                  <span className="font-medium text-gray-900">₹40</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-green-600">Discount</span>
                  <span className="font-medium text-green-600">− ₹118</span>
                </div> */}
              </div>

              <div className="my-5 border-t border-gray-200" />

              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-900">
                  Total (Incl. taxes)
                </span>

                <span className="text-xl font-bold text-gray-900">
                  ₹{subtotal}
                </span>
              </div>

              {/* Coupon */}
              {/* <div className="mt-6 rounded-xl bg-orange-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <span className="text-xl">🏷️</span>

                    <div>
                      <p className="text-sm font-bold text-orange-700">
                        FREEDEL
                      </p>

                      <p className="mt-1 text-xs text-green-600">
                        You saved ₹118 with this coupon
                      </p>
                    </div>
                  </div>

                  <button className="text-xs font-semibold text-red-600">
                    Remove
                  </button>
                </div>
              </div> */}

              {/* Checkout */}
              <button className="mt-6 w-full rounded-xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 active:scale-[0.98]">
                Proceed to Checkout
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
                <span>🔒</span>
                <span>Secure Checkout</span>
              </div>
            </div>

            {/* Benefits */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-xl">
                    🛡️
                  </div>

                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      100% Secure Payments
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Your payment details are safe with us.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-xl">
                    🛵
                  </div>

                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Fast Delivery
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Get your order delivered hot and fresh.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-50 text-xl">
                    ⭐
                  </div>

                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Best Quality
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      We use 100% real ingredients.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Features */}
        <div className="mt-10 rounded-2xl border border-gray-200 bg-white px-8 py-7 shadow-sm">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-50 text-2xl">
                %
              </div>

              <div>
                <p className="font-bold text-gray-900">Best Offers</p>

                <p className="mt-1 text-sm text-gray-500">
                  Grab exciting offers and discounts
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-50 text-2xl">
                🛡️
              </div>

              <div>
                <p className="font-bold text-gray-900">Safe & Secure</p>

                <p className="mt-1 text-sm text-gray-500">
                  100% secure payment guarantee
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-50 text-2xl">
                🎧
              </div>

              <div>
                <p className="font-bold text-gray-900">24/7 Support</p>

                <p className="mt-1 text-sm text-gray-500">
                  We are always here to help you
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-purple-50 text-2xl">
                ↻
              </div>

              <div>
                <p className="font-bold text-gray-900">Easy Returns</p>

                <p className="mt-1 text-sm text-gray-500">
                  Not satisfied? Easy return within 7 days
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { CartPage };
