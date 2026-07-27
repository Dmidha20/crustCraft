import { useState } from "react";
import type { Pizza, Variant } from "../../home/types";

type PizzaDetailProps = {
  pizza: Pizza;
  onClose: () => void;
};

const PizzaDetailPopup = ({ pizza, onClose }: PizzaDetailProps) => {
  const [selectedVariant, setSelectedVariant] = useState<Variant>(
    pizza.varients[0],
  );

  const [selectedQty, setSelectedQty] = useState(1);

  const price = pizza.prices[0][selectedVariant] * selectedQty;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-2xl text-gray-500 transition hover:bg-gray-100 hover:text-black"
        >
          &#10005;
        </button>

        <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-2">
          {/* Left */}
          <div className="overflow-hidden rounded-2xl">
            <img
              src={pizza.image}
              alt={pizza.name}
              className="h-full w-full rounded-2xl object-cover transition duration-300 hover:scale-105"
            />
          </div>

          {/* Right */}
          <div className="flex flex-col">
            <h2 className="text-3xl font-bold text-gray-900">{pizza.name}</h2>

            <span
              className={`mt-3 inline-flex w-fit rounded-full px-3 py-1 text-sm font-semibold ${
                pizza.category === "veg"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {pizza.category.toUpperCase()}
            </span>

            <p className="mt-5 leading-7 text-gray-600">{pizza.description}</p>

            <hr className="my-7" />

            {/* Size */}
            <div>
              <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Size
              </label>

              <div className="flex gap-3">
                {pizza.varients.map((variant) => (
                  <button
                    key={variant}
                    onClick={() => setSelectedVariant(variant)}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                      selectedVariant === variant
                        ? "border-orange-500 bg-orange-500 text-white"
                        : "border-gray-300 bg-white hover:border-orange-400"
                    }`}
                  >
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty */}
            <div className="mt-6">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Quantity
              </label>

              <select
                value={selectedQty}
                onChange={(e) => setSelectedQty(Number(e.target.value))}
                className="w-32 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-orange-500"
              >
                {Array.from({ length: 10 }, (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div className="mt-8 flex items-center justify-between rounded-xl bg-orange-50 p-4">
              <div>
                <p className="text-sm text-gray-500">Total Price</p>

                <p className="text-3xl font-bold text-orange-600">₹{price}</p>
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-500">
                  {selectedQty} × {selectedVariant}
                </p>
              </div>
            </div>

            {/* Button */}
            <button className="mt-8 w-full rounded-xl bg-orange-500 py-3 text-lg font-semibold text-white transition duration-200 hover:bg-orange-600 active:scale-95">
              🛒 Add to Cart • ₹{price}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export { PizzaDetailPopup };
