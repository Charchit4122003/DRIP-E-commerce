import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import axios from "axios";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import PromoTiles from "../components/PromoTiles";
import FeatureGrid from "../components/FeatureGrid";

const Home = () => {
  const [products, setProducts] = useState([]); // ✅ backend products

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/products/get-all",
          { withCredentials: true }
        );
        setProducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  // You can add hero/collection data here if needed later

  // Featured collections (static demo)
  const collections = [
    {
      id: 1,
      title: "JUST DO IT",
      subtitle: "Nike Sportswear",
      description: "Classics designed for comfort and style.",
      image:
        "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&h=400&fit=crop",
      cta: "Shop",
    },
    {
      id: 2,
      title: "MEMBER EXCLUSIVE",
      subtitle: "The Latest Drops",
      description: "Get early access to limited releases.",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=400&fit=crop",
      cta: "Join Now",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <Hero />

      <PromoTiles />
      <FeatureGrid />

      {/* Collections */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="relative bg-black text-white rounded-lg overflow-hidden min-h-[400px] flex items-end group cursor-pointer"
            >
              <img
                src={collection.image}
                alt={collection.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
              />
              <div className="relative z-10 p-8 w-full">
                <div className="text-sm font-medium mb-2 tracking-wide">
                  {collection.subtitle}
                </div>
                <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight">
                  {collection.title}
                </h2>
                <p className="text-lg mb-6 max-w-md">
                  {collection.description}
                </p>
                <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors">
                  {collection.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🔥 Products (backend) */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Featured Bikes</h2>
          <button className="flex items-center text-gray-900 hover:text-gray-600 font-medium">
            Shop All <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>

        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.length === 0 ? (
            <p className="text-gray-500">Loading products...</p>
          ) : (
            products.map((product) => (
              <div
                key={product._id}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredProduct(product._id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="relative bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={product.image[0]}
                    alt={product.title}
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    className={`absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg transition-all duration-300 ${
                      hoveredProduct === product._id
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95"
                    }`}
                  >
                    <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900">
                      {product.title}
                    </h3>
                    <span className="font-bold text-gray-900">
                      ${product.price}
                    </span>
                  </div>
                  <p className="text-gray-600">{product.description}</p>
                </div>
              </div>
            ))
          )}
        </div> */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.length === 0 ? (
            <p className="text-gray-500">Loading products...</p>
          ) : (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
