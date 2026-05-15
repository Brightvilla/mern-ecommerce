import { useState } from "react";

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="card">
      <div className="card-img-wrap">
        <img src={product.image} alt={product.name} />
        {product.category && <span className="card-category">{product.category}</span>}
        {product.stock < 5 && product.stock > 0 && (
          <span className="badge-low">Only {product.stock} left</span>
        )}
        {product.stock === 0 && <span className="badge-out">Out of Stock</span>}
      </div>

      <div className="card-body">
        <h3 className="card-name">{product.name}</h3>
        <p className="card-desc">{product.description}</p>

        <div className="card-footer">
          <span className="card-price">${product.price}</span>
          <button
            className={`add-btn ${added ? "added" : ""}`}
            onClick={handleAdd}
            disabled={product.stock === 0}
          >
            {added ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
