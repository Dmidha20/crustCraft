import { useState } from "react";
import { ProductCard } from "../../../components/cards";
import { Pizzas } from "../../../mock";
import type { Pizza } from "../types";
import { PizzaDetailPopup } from "../../product/view/product-detail-popup";

const HomePage = () => {
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);

  const handleSelect = (pizza: Pizza) => {
    setSelectedPizza(pizza);
  };

  const handleClose = () => {
    setSelectedPizza(null);
  };

  return (
    <>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Pizzas.map((pizza) => (
          <ProductCard
            key={pizza.name}
            product={pizza}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {selectedPizza && (
        <PizzaDetailPopup
          pizza={selectedPizza}
          onClose={handleClose}
        />
      )}
    </>
  );
};

export default HomePage;