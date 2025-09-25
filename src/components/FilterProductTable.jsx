// Import
import { useState } from "react";
import axios from "axios";

// Components
import SearchBar from "./SearchBar";
import ProductTable from "./ProductTable";

export default function FilterableProductTable() {
  const [items, setItems] = useState(null);
  const [formData, setFormData] = useState({
    searchText: "",
    inStock: false,
  });

 async function handleClick() {
    try {
      let res = await axios("http://localhost:3000/api/produce/");

      setItems(res.data);
    } catch (err) {
      console.error(err.message);
      alert(`🚨 Failed to get items!!!`);
    }
  }

  return (
    <div>
      <SearchBar formData={formData} setFormData={setFormData} />
      {items ? (
        <ProductTable produce={items} formData={formData} />
      ) : (
        <button onClick={handleClick}>Get Items</button>
      )}
    </div>
  );
}
