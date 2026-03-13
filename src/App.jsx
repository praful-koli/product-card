import "./App.css";
import ProductCard from "./components/productcard/ProductCard";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹1999",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹2999",
    category: "Gadgets",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80",
    inStock: false,
  },
  {
    id: 3,
    name: "Running Shoes",
    price: "₹2499",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    inStock: true,
  },
  {
    id: 4,
    name: "Laptop Backpack",
    price: "₹1499",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
    inStock: true,
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: "₹3499",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
    inStock: true,
  },
  {
    id: 6,
    name: "Sunglasses",
    price: "₹999",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
    inStock: false,
  },
  {
    id: 7,
    name: "Mechanical Keyboard",
    price: "₹4999",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80",
    inStock: true,
  },
  {
    id: 8,
    name: "Casual T-Shirt",
    price: "₹599",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    inStock: false,
  },
  {
    id: 9,
    name: "Gaming Mouse",
    price: "₹1299",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
    inStock: true,
  },
  {
    id: 10,
    name: "Water Bottle",
    price: "₹499",
    category: "Fitness",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80",
    inStock: true,
  },
  {
    id: 11,
    name: "Denim Jacket",
    price: "₹1899",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=400&q=80",
    inStock: false,
  },
  {
    id: 12,
    name: "Wireless Charger",
    price: "₹899",
    category: "Gadgets",
    image:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&q=80",
    inStock: true,
  },
  {
    id: 13,
    name: "Dumbbells Set",
    price: "₹2199",
    category: "Fitness",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
    inStock: true,
  },
  {
    id: 14,
    name: "Desk Lamp",
    price: "₹749",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
    inStock: false,
  },
];

function App() {
  return (
    <div className="app">
      <h1 className="heading">Our Products</h1>
      <div className="cards-container">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;
