import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        loading="lazy"
      />
      <h3>{product.name}</h3>
      <p className="price">{product.price} €</p>
      <button className="btn">Añadir al carrito</button>
    </div>
  );
}

export default ProductCard;
