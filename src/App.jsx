import "./App.css";
import ProductCard from './components/ProductCard'

  const handleAddToCart = (productName) => {
    console.log(`Added ${productName} to cart`);
  };

const sampleData = {
  productName: "MacBook Pro ",
  price: 99.99,
  imageUrl:
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
  isOnSale: true,
};

function App() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <ProductCard {...sampleData} onAddToCart={handleAddToCart} />
    </div>
  );
}

export default App;
