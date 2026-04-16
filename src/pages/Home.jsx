import React, { useState } from "react";
import propertiesData from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import FilterBar from "../components/FilterBar";

function Home() {
  const [filter, setFilter] = useState("");

  const filteredProperties = propertiesData.filter(p =>
    filter === "" ? true : p.type === filter
  );

  return (
    <div>
      <h2>RentaFácil - Fusagasugá</h2>
      <FilterBar setFilter={setFilter} />
      {filteredProperties.map(property => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}

export default Home;
