import React, { useState } from "react";

const InvoiceFilter = ({ onFilter, persons }) => {
  const [filters, setFilters] = useState({
    invoiceNumber: "",
    seller: "",
    buyer: "",
    product: "",
    minPrice: "",
    maxPrice: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => {
      const newFilters = { ...prev, [name]: value };
      onFilter(newFilters); // Zavolání funkce pro filtrování
      return newFilters;
    });
  };

  return (
    <div>
      <input
        type="text"
        name="invoiceNumber"
        value={filters.invoiceNumber}
        onChange={handleChange}
        placeholder="Číslo faktury"
      />
      <select
        name="seller"
        value={filters.seller}
        onChange={handleChange}
      >
        <option value="">Prodejce</option>
        {persons.map((person) => (
          <option key={person._id} value={person._id}>
            {person.name}
          </option>
        ))}
      </select>
      <select
        name="buyer"
        value={filters.buyer}
        onChange={handleChange}
      >
        <option value="">Kupující</option>
        {persons.map((person) => (
          <option key={person._id} value={person._id}>
            {person.name}
          </option>
        ))}
      </select>
      <input
        type="text"
        name="product"
        value={filters.product}
        onChange={handleChange}
        placeholder="Produkt"
      />
      <input
        type="number"
        name="minPrice"
        value={filters.minPrice}
        onChange={handleChange}
        placeholder="Minimální cena"
      />
      <input
        type="number"
        name="maxPrice"
        value={filters.maxPrice}
        onChange={handleChange}
        placeholder="Maximální cena"
      />
    </div>
  );
};
