import React from "react";

function FilterBar({ setFilter }) {
  return (
    <div>
      <h3>Filtros</h3>
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">Todos</option>
        <option value="Casa">Casa</option>
        <option value="Apartamento">Apartamento</option>
        <option value="Habitación">Habitación</option>
      </select>
    </div>
  );
}

export default FilterBar;
