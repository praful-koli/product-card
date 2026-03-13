import './ProductCard.css';

function ProductCard({ product }) {
  const { name, price, category, image, inStock } = product;

  function handleAddToCart() {
    alert(`${name} added to cart!`);
  }

  return (
    <div className={`card ${!inStock ? 'out-of-stock' : ''}`}>
      <div className="card-image-wrap">
        <img src={image} alt={name} className="card-img" />
        {!inStock && <span className="oos-badge">Out of Stock</span>}
      </div>
      <div className="card-body">
        <h2 className="card-name">{name}</h2>
        <p className="card-category">{category}</p>
        <p className="card-price">{price}</p>
        <button
          className="add-to-cart-btn"
          onClick={handleAddToCart}
          disabled={!inStock}
        >
          {inStock ? 'Add To Cart' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
