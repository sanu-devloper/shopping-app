import React, { useState } from "react";
import { FaEdit, FaTrash, FaRegHeart } from "react-icons/fa";

const initialProducts = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  name: `Product ${i + 1}`,
  price: (100 + i * 20).toFixed(2),
  image: `https://picsum.photos/300/250?random=${i + 1}`,
  description: `Product ${i + 1} is a high-quality item priced at $${(100 + i * 20).toFixed(2)}. Ideal for daily use.`
}));

export default function ProductGrid() {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', description: '' });
  const [isCartPopupVisible, setIsCartPopupVisible] = useState(false);
  const [addedProductName, setAddedProductName] = useState('');
  const [isDeletePopupVisible, setIsDeletePopupVisible] = useState(false);
  const [deletedProductName, setDeletedProductName] = useState('');
  const [isUpdatePopupVisible, setIsUpdatePopupVisible] = useState(false);
  const [updatedProductInfo, setUpdatedProductInfo] = useState({ name: '', changes: [] });

  const openUpdateModal = (product) => {
    setIsUpdateMode(true);
    setCurrentProduct(product);
    setFormData({ name: product.name, price: product.price, description: product.description });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentProduct(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProduct = () => {
    const changes = [];
    if (currentProduct.name !== formData.name) changes.push('Name');
    if (currentProduct.price !== formData.price) changes.push('Price');
    if (currentProduct.description !== formData.description) changes.push('Description');

    setProducts(products.map(p =>
      p.id === currentProduct.id ? { ...p, ...formData } : p
    ));

    setUpdatedProductInfo({ name: formData.name, changes });
    setIsUpdatePopupVisible(true);
    setTimeout(() => {
      setIsUpdatePopupVisible(false);
    }, 3000);
    closeModal();
  };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      setProducts(products.filter(p => p.id !== product.id));
      setDeletedProductName(product.name);
      setIsDeletePopupVisible(true);
      setTimeout(() => {
        setIsDeletePopupVisible(false);
      }, 3000);
    }
  };

  const handleAddToCart = (product) => {
    setAddedProductName(product.name);
    setIsCartPopupVisible(true);
    setTimeout(() => {
      setIsCartPopupVisible(false);
    }, 3000);
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-center">Our Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          {products.map((p) => (
            <div
              key={p.id}
              className="group relative bg-white border rounded-lg shadow-sm hover:shadow-md transition p-4 flex flex-col"
            >
              <img
                src={p.image}
                alt={p.name}
                className="rounded-md mb-4 w-full h-40 object-cover"
              />
              <div className="absolute top-3 right-3 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openUpdateModal(p)}
                  aria-label="Edit"
                  className="bg-white/80 p-2 rounded-full hover:bg-blue-100"
                >
                  <FaEdit className="text-gray-700" />
                </button>
                <button
                  onClick={() => handleDeleteProduct(p)}
                  aria-label="Delete"
                  className="bg-white/80 p-2 rounded-full hover:bg-red-100"
                >
                  <FaTrash className="text-gray-700" />
                </button>
              </div>
              <h3 className="text-gray-900 font-medium">{p.name}</h3>
              <p className="text-gray-600 text-sm">{p.description}</p>
              <p className="text-gray-600 text-sm">${p.price}</p>
              <button
                onClick={() => handleAddToCart(p)}
                className="mt-3 bg-yellow-700 text-white py-2 rounded-md hover:bg-yellow-800"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
      
      {/* CRUD Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Update Product</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleSaveProduct(); }}>
              <div className="mb-4">
                <label className="block text-gray-700">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full mt-1 border rounded-md px-3 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full mt-1 border rounded-md px-3 py-2"
                  step="0.01"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full mt-1 border rounded-md px-3 py-2"
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-yellow-700 text-white px-4 py-2 rounded-md hover:bg-yellow-800"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pop-up Container */}
      <div className="fixed top-4 right-4 z-50 flex flex-col space-y-2">
        {/* Cart Pop-up */}
        {isCartPopupVisible && (
          <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fadeInOut">
            <p>🎉 "{addedProductName}" has been added to your cart!</p>
          </div>
        )}

        {/* Product Deleted Pop-up */}
        {isDeletePopupVisible && (
          <div className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fadeInOut">
            <p>🗑️ "{deletedProductName}" has been removed.</p>
          </div>
        )}

        {/* Product Updated Pop-up */}
        {isUpdatePopupVisible && (
          <div className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fadeInOut">
            <p>✨ "{updatedProductInfo.name}" updated successfully!</p>
            {updatedProductInfo.changes.length > 0 && (
              <p className="text-sm mt-1">Changes: {updatedProductInfo.changes.join(', ')}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}