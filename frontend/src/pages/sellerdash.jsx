// import React, { useState, useEffect } from "react";
// import { Plus, Package, DollarSign, Eye, Edit2, Trash2 } from "lucide-react";

// const SellerDashboard = () => {
//   const [products, setProducts] = useState([]);
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [newProduct, setNewProduct] = useState({
//     title: "",
//     description: "",
//     price: "",
//     image: "",
//   });

//   // ✅ Fetch products from backend on load
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:5000/api/products/get-all",
//           { credentials: "include" }
//         );
//         const data = await response.json();
//         if (response.ok) {
//           setProducts(data.products);
//         } else {
//           console.error(data.message);
//         }
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // ✅ Add product
//   const handleAddProduct = async (e) => {
//     e.preventDefault();
//     if (newProduct.title && newProduct.description && newProduct.price) {
//       try {
//         const formData = new FormData();
//         formData.append("title", newProduct.title);
//         formData.append("description", newProduct.description);
//         formData.append("price", newProduct.price);
//         if (newProduct.image) {
//           formData.append("image", newProduct.image);
//         }

//         const response = await fetch("http://localhost:5000/api/products/add", {
//           method: "POST",
//           body: formData,
//           credentials: "include",
//         });

//         const data = await response.json();
//         if (response.ok) {
//           setProducts((prev) => [...prev, data.product]);
//           setNewProduct({ title: "", description: "", price: "", image: "" });
//           setShowAddForm(false);
//         } else {
//           alert(data.message || "Failed to add product.");
//         }
//       } catch (error) {
//         alert("Error adding product: " + error.message);
//       }
//     }
//   };

//   // ✅ Delete product (from backend + frontend state)
//   const handleDeleteProduct = async (id) => {
//     try {
//       const response = await fetch(`http://localhost:5000/api/products/${id}`, {
//         method: "DELETE",
//         credentials: "include",
//       });
//       if (response.ok) {
//         setProducts(products.filter((product) => product._id !== id));
//       } else {
//         const data = await response.json();
//         alert(data.message || "Failed to delete product.");
//       }
//     } catch (error) {
//       alert("Error deleting product: " + error.message);
//     }
//   };

//   const totalProducts = products.length;
//   const totalValue = products.reduce(
//     (sum, product) => sum + Number(product.price || 0),
//     0
//   );

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <div className="bg-white shadow-sm border-b">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center py-6">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900">
//                 Seller Dashboard
//               </h1>
//               <p className="text-gray-600 mt-1">
//                 Manage your products and inventory
//               </p>
//             </div>
//             <button
//               onClick={() => setShowAddForm(true)}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
//             >
//               <Plus size={20} />
//               Add Product
//             </button>

//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <div className="bg-white rounded-xl shadow-sm p-6 border">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">
//                   Total Products
//                 </p>
//                 <p className="text-3xl font-bold text-gray-900">
//                   {totalProducts}
//                 </p>
//               </div>
//               <div className="bg-blue-100 p-3 rounded-lg">
//                 <Package className="text-blue-600" size={24} />
//               </div>
//             </div>
//           </div>
//           <div className="bg-white rounded-xl shadow-sm p-6 border">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Total Value</p>
//                 <p className="text-3xl font-bold text-gray-900">
//                   ${totalValue.toFixed(2)}
//                 </p>
//               </div>
//               <div className="bg-green-100 p-3 rounded-lg">
//                 <DollarSign className="text-green-600" size={24} />
//               </div>
//             </div>
//           </div>
//           <div className="bg-white rounded-xl shadow-sm p-6 border">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Avg. Price</p>
//                 <p className="text-3xl font-bold text-gray-900">
//                   $
//                   {totalProducts > 0
//                     ? (totalValue / totalProducts).toFixed(2)
//                     : "0.00"}
//                 </p>
//               </div>
//               <div className="bg-purple-100 p-3 rounded-lg">
//                 <Eye className="text-purple-600" size={24} />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Products Grid */}
//         <div className="bg-white rounded-xl shadow-sm border">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-semibold text-gray-900">
//               Your Products
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
//             {products.map((product) => (
//               <div
//                 key={product._id}
//                 className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
//               >
//                 <img
//                   src={product.image?.[0] || product.image || ""}
//                   alt={product.title}
//                   className="w-full h-48 object-cover"
//                 />
//                 <div className="p-4">
//                   <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
//                     {product.title}
//                   </h3>
//                   <p className="text-gray-600 text-sm mb-3 line-clamp-2">
//                     {product.description}
//                   </p>
//                   <div className="flex justify-between items-center">
//                     <span className="text-xl font-bold text-green-600">
//                       ${product.price}
//                     </span>
//                     <div className="flex gap-2">
//                       <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
//                         <Edit2 size={16} />
//                       </button>
//                       <button
//                         onClick={() => handleDeleteProduct(product._id)}
//                         className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
//                       >
//                         <Trash2 size={16} />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Add Product Modal */}
//       {showAddForm && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6">
//               <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-xl font-semibold text-gray-900">
//                   Add New Product
//                 </h2>
//                 <button
//                   onClick={() => setShowAddForm(false)}
//                   className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
//                 >
//                   ×
//                 </button>
//               </div>

//               <div className="space-y-4">
//                 <input
//                   type="text"
//                   required
//                   value={newProduct.title}
//                   onChange={(e) =>
//                     setNewProduct({ ...newProduct, title: e.target.value })
//                   }
//                   placeholder="Product Title"
//                   className="w-full px-3 py-2 border rounded-lg"
//                 />
//                 <textarea
//                   required
//                   rows={3}
//                   value={newProduct.description}
//                   onChange={(e) =>
//                     setNewProduct({
//                       ...newProduct,
//                       description: e.target.value,
//                     })
//                   }
//                   placeholder="Product Description"
//                   className="w-full px-3 py-2 border rounded-lg"
//                 />
//                 <input
//                   type="number"
//                   required
//                   value={newProduct.price}
//                   onChange={(e) =>
//                     setNewProduct({ ...newProduct, price: e.target.value })
//                   }
//                   placeholder="Price"
//                   className="w-full px-3 py-2 border rounded-lg"
//                 />
//                 <input
//                   type="file"
//                   onChange={(e) =>
//                     setNewProduct({ ...newProduct, image: e.target.files[0] })
//                   }
//                   className="w-full px-3 py-2 border rounded-lg"
//                 />

//                 <div className="flex gap-3 pt-4">
//                   <button
//                     type="button"
//                     onClick={() => setShowAddForm(false)}
//                     className="flex-1 px-4 py-2 border rounded-lg"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={handleAddProduct}
//                     className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg"
//                   >
//                     Add Product
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SellerDashboard;

import React, { useState, useEffect } from "react";
import {
  Plus,
  Package,
  DollarSign,
  Eye,
  Edit2,
  Trash2,
  Tag,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const SellerDashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
  });

  // ✅ Fetch products from backend on load
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/products/get-all",
          { credentials: "include" }
        );
        const data = await response.json();
        if (response.ok) {
          setProducts(data.products);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  // ✅ Add product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (newProduct.title && newProduct.description && newProduct.price) {
      try {
        const formData = new FormData();
        formData.append("title", newProduct.title);
        formData.append("description", newProduct.description);
        formData.append("price", newProduct.price);
        if (newProduct.image) {
          formData.append("image", newProduct.image);
        }

        const response = await fetch("http://localhost:5000/api/products/add", {
          method: "POST",
          body: formData,
          credentials: "include",
        });

        const data = await response.json();
        if (response.ok) {
          setProducts((prev) => [...prev, data.product]);
          setNewProduct({ title: "", description: "", price: "", image: "" });
          setShowAddForm(false);
        } else {
          alert(data.message || "Failed to add product.");
        }
      } catch (error) {
        alert("Error adding product: " + error.message);
      }
    }
  };

  // ✅ Delete product (from backend + frontend state)
  const handleDeleteProduct = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (response.ok) {
        setProducts(products.filter((product) => product._id !== id));
      } else {
        const data = await response.json();
        alert(data.message || "Failed to delete product.");
      }
    } catch (error) {
      alert("Error deleting product: " + error.message);
    }
  };

  // Navigate to coupon dashboard
  const handleNavigateToCoupons = () => {
    navigate("/coupondash");
  };

  const totalProducts = products.length;
  const totalValue = products.reduce(
    (sum, product) => sum + Number(product.price || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Seller Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Manage your products and inventory
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleNavigateToCoupons}
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
              >
                <Tag size={20} />
                Coupon Section
              </button>
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
              >
                <Plus size={20} />
                Add Product
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Products
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  {totalProducts}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Package className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-3xl font-bold text-gray-900">
                  ${totalValue.toFixed(2)}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <DollarSign className="text-green-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg. Price</p>
                <p className="text-3xl font-bold text-gray-900">
                  $
                  {totalProducts > 0
                    ? (totalValue / totalProducts).toFixed(2)
                    : "0.00"}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Eye className="text-purple-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-900">
              Your Products
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <img
                  src={product.image?.[0] || product.image || ""}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-green-600">
                      ${product.price}
                    </span>
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product._id)}
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Add New Product
                </h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  required
                  value={newProduct.title}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, title: e.target.value })
                  }
                  placeholder="Product Title"
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <textarea
                  required
                  rows={3}
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      description: e.target.value,
                    })
                  }
                  placeholder="Product Description"
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <input
                  type="number"
                  required
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  placeholder="Price"
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <input
                  type="file"
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, image: e.target.files[0] })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                />

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 px-4 py-2 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddProduct}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg"
                  >
                    Add Product
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
