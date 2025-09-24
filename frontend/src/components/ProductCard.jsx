import React from "react";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product, onClick }) => {
  const { addToCart } = useCart();
  const imgSrc = Array.isArray(product.image)
    ? product.image[0]
    : product.image;

  return (
    <div className="group bg-white rounded-lg border hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative bg-gray-50">
        <img
          src={imgSrc}
          alt={product.title}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full shadow hover:scale-110 transition">
          <Heart className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-gray-900 line-clamp-1">
          {product.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center gap-2">
          <div className="flex items-center text-yellow-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                fill={i < 4 ? "#f59e0b" : "none"}
                stroke="#f59e0b"
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">(1,245)</span>
        </div>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xl font-bold text-gray-900">
            ${product.price}
          </span>
          <button
            onClick={() => {
              addToCart(product);
              console.log("Added to cart:", product);
            }}
            className="inline-flex items-center gap-2 bg-[#ffd814] hover:bg-[#f7ca00] text-black px-4 py-2 rounded-md font-medium"
          >
            <ShoppingCart size={16} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
