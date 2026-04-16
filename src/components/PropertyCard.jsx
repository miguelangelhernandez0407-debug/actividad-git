import React from "react";

function PropertyCard({ property }) {
  return (
    <div>
      <h4>{property.title}</h4>
      <p>Precio: ${property.price}</p>
      <p>Tipo: {property.type}</p>
      <p>Ubicación: {property.location}</p>
    </div>
  );
}

export default PropertyCard;
