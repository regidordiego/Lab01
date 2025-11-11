import { useState } from "react";
import Header from "./components/Header/Header";
import ProductList from "./components/ProductList/ProductList";
import { productsData } from "./fakeapi/products";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header onSearchChange={setSearch} />
      <main>
        <ProductList products={filteredProducts} />
      </main>
    </div>
  );
}

export default App;
