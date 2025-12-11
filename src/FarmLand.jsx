import React from "react";
import { Link } from "react-router-dom";
const FarmLand = () => {
  const farm = [
    { id: 123, name: "Indus valley" },
    { id: 345, name: "yamuna valley" },
    { id: 567, name: "ganga valley" },
  ];
  return (
    <div>
      <h2>🌾 Farm List</h2>
      <ul>
        {farm.map((item, index) => (
          <li key={item.id}>
            <Link to={`/farmer/${item.id}`}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FarmLand;
