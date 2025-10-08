import React from "react";

const ProductCard = ({
  productName,
  price,
  imageUrl,
  isOnSale,
  onAddToCart,
}) => {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(productName);
    } else {
      console.log(`Added ${productName} to cart`);
    }
  };

  return (
    <div className="max-w-xs w-full bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative">
        <img
          src={imageUrl}
          alt={productName}
          className="w-full h-56 object-cover"
        />
        {isOnSale && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            SALE
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col justify-between">
        <h2 className="text-lg font-semibold text-gray-800 truncate">
          {productName}
        </h2>
        <p className="text-gray-600 text-sm mt-1">${price.toFixed(2)}</p>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
