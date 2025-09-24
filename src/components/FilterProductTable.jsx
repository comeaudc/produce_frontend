// Import
import { useState } from "react";

// Components
import SearchBar from "./SearchBar";
import ProductTable from "./ProductTable";

export default function FilterableProductTable() {
  const [formData, setFormData] = useState({
    searchText: "",
    inStock: false,
  });

  return (
    <div>
      <SearchBar formData={formData} setFormData={setFormData} />
      <ProductTable formData={formData} />
    </div>
  );
}
