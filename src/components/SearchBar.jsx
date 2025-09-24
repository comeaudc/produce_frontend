export default function SearchBar({ formData, setFormData }) {
  let { searchText, inStock } = formData; //Desctruture formData for ease of use

  function handleChange(e) {
    if (e.target.name) {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    } else {
      setFormData({ ...formData, inStock: !formData.inStock });
    }
  }

  return (
    <form>
      <input
        type="text"
        value={searchText}
        name="searchText"
        placeholder="Search..."
        onChange={handleChange}
      />
      <label>
        <input type="checkbox" checked={inStock} onChange={handleChange} />
        Only show products in stock
      </label>
    </form>
  );
}
