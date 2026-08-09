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

  const handleSelect = (pizza: Pizza) => {
    setSelectedPizza(pizza);
  };

  const handleClose = () => {
    setSelectedPizza(null);
  };

  useEffect(() => {
    dispatch(getAllPizzas());
  }, [dispatch]);

  console.log("pizzasState", pizzasState);
  console.log("pizzas", pizzas);
  console.log("Is Array?", Array.isArray(pizzas));
  return (
    <>
      {loading ? (
        <h1>Loading...</h1>
      ) : error ? (
        <h1>Something went wrong</h1>
      ) : (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pizzas?.map((pizza: Pizza) => (
            <ProductCard
              key={pizza.name}
              product={pizza}
              onSelect={handleSelect}
            />
          ))}
        </div>
      )}

      {selectedPizza && (
        <PizzaDetailPopup pizza={selectedPizza} onClose={handleClose} />
      )}
    </>
  );
};

export default HomePage;
