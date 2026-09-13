import { useState } from "react";
import type { Pizza, Variant } from "../../modules/home/types";
import { useDispatch } from "react-redux";
import { addToCart } from "../../actions/cartActions";

type ProductCardProps = {
  product: Pizza;
  onSelect: (pizza: Pizza, variant: Variant) => void;
};

const ProductCard = ({ product, onSelect }: ProductCardProps) => {
  const [selectedVariant, setSelectedVariant] = useState<Variant>(
    product.varients[0],
  );
  const [selectedQty, setSelectedQty] = useState(1);

  const dispatch = useDispatch<any>();
  const price = product.prices[0][selectedVariant];

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    dispatch(addToCart(product, selectedQty, selectedVariant));
  };

  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      onClick={() => onSelect(product, selectedVariant)}
    >
      {/* Image */}
      <img
        src={product.image}
        alt={product.name}
        className="h-42 w-full object-cover"
      />

      {/* Content */}
      <div className="flex flex-1 flex-col p-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <h2 className="line-clamp-2 text-lg font-semibold leading-6">
            {product.name}
          </h2>

          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
              product.category === "veg"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {product.category}
          </span>
        </div>

        {/* Price */}
        <p className="mt-1 text-xl font-bold text-orange-600">₹{price}</p>

        {/* Selects */}
        <div className="mt-1 grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-gray-500">
              Size
            </label>

            <select
              value={selectedVariant}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setSelectedVariant(e.target.value as Variant)}
              className="w-full rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm outline-none transition focus:border-orange-500"
            >
              {product.varients.map((variant) => (
                <option key={variant} value={variant}>
                  {variant}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-gray-500">
              Qty
            </label>

            <select
              className="w-full rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm outline-none transition focus:border-orange-500"
              value={selectedQty}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setSelectedQty(Number(e.target.value))}
            >
              {Array.from({ length: 10 }, (_, index) => (
                <option key={index + 1} value={index + 1}>
                  {index + 1}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Button */}
        <div className="mt-auto pt-2">
          <button
            className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 active:scale-95"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export { ProductCard };
