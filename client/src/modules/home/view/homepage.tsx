import { useEffect, useState } from "react";
import { ProductCard } from "../../../components/cards";
import type { Pizza } from "../types";
import { PizzaDetailPopup } from "../../product/view/product-detail-popup";
import { useDispatch, useSelector } from "react-redux";
import { getAllPizzas } from "../../../actions/pizzaActions";

const HomePage = () => {
  const dispatch = useDispatch<any>();

  const pizzasState = useSelector((state: any) => state.pizzaReducer);

  const { pizzas, error, loading } = pizzasState;

  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [search, setSearch] = useState<string>("");

  const filteredPizzas = pizzas?.filter((pizza: Pizza) =>
    pizza.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = (pizza: Pizza) => {
    setSelectedPizza(pizza);
  };

  const handleClose = () => {
    setSelectedPizza(null);
  };

  useEffect(() => {
    dispatch(getAllPizzas());
  }, [dispatch]);

  return (
    <>
      <div className="mx-auto my-6 max-w-2xl px-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search pizzas..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-sm text-gray-800 shadow-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
          />

          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>
        </div>
      </div>
      {loading ? (
        <h1>Loading...</h1>
      ) : error ? (
        <h1>Something went wrong</h1>
      ) : (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPizzas && filteredPizzas.length > 0 ? (
            filteredPizzas.map((pizza: Pizza) => (
              <ProductCard
                key={pizza.name}
                product={pizza}
                onSelect={handleSelect}
              />
            ))
          ) : (
            <div>No Pizzas Found</div>
          )}
        </div>
      )}

      {selectedPizza && (
        <PizzaDetailPopup pizza={selectedPizza} onClose={handleClose} />
      )}
    </>
  );
};

export default HomePage;
