import "./SearchBar.css";

function SearchBar({ onSearchChange }) {
  const handleChange = (event) => {
    onSearchChange(event.target.value);
  };

  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Buscar producto..."
      onChange={handleChange}
    />
  );
}

export default SearchBar;
