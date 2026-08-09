const ItemCard = () => {
  return (
    <div className="flex gap-4 rounded-xl border border-gray-200 p-4">
      {/* Image */}
      <div className="h-32 w-32 shrink-0">
        <img
          src="..."
          alt="Margherita Pizza"
          className="h-full w-full rounded-lg object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold">Margherita</h2>

          <p className="mt-1 text-sm text-gray-500">
            Classic Delight with 100% real mozzarella cheese and fresh basil
          </p>

          <p className="mt-2 text-sm font-medium">
            Regular (8 inch) | Classic Crust
          </p>

          <p className="mt-1 text-sm text-green-600">In Stock</p>
        </div>

        {/* Bottom */}
        <div className="mt-4 flex items-center justify-between">
          {/* Quantity */}
          <div className="flex items-center rounded-lg border border-gray-200">
            <button className="px-3 py-1">−</button>

            <span className="px-3">1</span>

            <button className="px-3 py-1">+</button>
          </div>

          {/* Price + Delete */}
          <div className="flex items-center gap-5">
            <p className="text-lg font-bold">₹299</p>

            <button className="text-sm text-red-500">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export {ItemCard}