import SearchBar from "./SearchBar";
import "./Header.css";

function Header({ onSearchChange }) {
  return (
    <header className="header">
      <h1 className="logo">Mi Tienda</h1>
      <SearchBar onSearchChange={onSearchChange} />
    </header>
  );
}

export default Header;
