import { ItemCard } from "./item-card";

const CartPage = () => {
  return (
    <>
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div>
          <div>
            <p> My cart</p>
            <p> continue shopping</p>
          </div>
          <p>
            Looks delicious ! You are just few clicks away from enjoying your
            meal .
          </p>
        </div>
        <div className=" mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              <ItemCard />
              <ItemCard />
            </div>
          </div>
          <div>
            Order Summary
            <div>
              <p>Subtotal</p>
              <p>Delivery Fee</p>
              <p>Discount</p>
            </div>
            <div>
              <ul>
                <li>100% Secure Payments</li>
                <li>Fast Delivery</li>
                <li>Best Quality</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { CartPage };
