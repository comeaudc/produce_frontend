import ProductCategoryRow from "./ProductCategoryRow";
import ProductRow from "./ProductRow";
import produce from "../utilities/data.mjs";

export default function ProductTable({ formData }) {
  let rows = [];
  let prevCat = null;

  for (let item of produce) {
    if (formData.inStock && !item.stocked) continue; //If not in stock and looking for only instock, skip this item

    if (!item.name.toLowerCase().includes(formData.searchText.toLowerCase()))
      continue;

    if (item.category !== prevCat) {
      rows.push(
        <ProductCategoryRow category={item.category} key={item.category} />
      );
    }

    rows.push(<ProductRow {...item} key={item.name} />);

    prevCat = item.category;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}
