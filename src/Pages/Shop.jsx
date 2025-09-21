// src/pages/Shop.js
import React, { useState } from "react";
import { FaRegHeart, FaRegStar, FaShippingFast, FaAward, FaShieldAlt, FaHeadset, FaEdit, FaTrash } from "react-icons/fa";

// Initial static product data
const initialProducts = Array.from({ length: 48 }).map((_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: (100 + i * 20).toFixed(2),
  image: `https://picsum.photos/300/250?random=${i + 1}`,
  description: `Product ${i + 1} is a high-quality item priced at $${(100 + i * 20).toFixed(2)}. Ideal for daily use.`
}));

const PRODUCTS_PER_PAGE = 6;

export default function Shop() {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', description: '' });
  const [isCartPopupVisible, setIsCartPopupVisible] = useState(false);
  const [addedProductName, setAddedProductName] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isNewProductPopupVisible, setIsNewProductPopupVisible] = useState(false);
  const [newlyAddedProductInfo, setNewlyAddedProductInfo] = useState({ name: '', page: 0 });
  const [isDeletePopupVisible, setIsDeletePopupVisible] = useState(false);
  const [deletedProductName, setDeletedProductName] = useState('');
  const [sortOption, setSortOption] = useState("latest");
  const [isUpdatePopupVisible, setIsUpdatePopupVisible] = useState(false);
  const [updatedProductInfo, setUpdatedProductInfo] = useState({ name: '', changes: [] });

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const openAddModal = () => {
    setIsUpdateMode(false);
    setFormData({ name: '', price: '', description: '' });
    setIsModalOpen(true);
  };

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
    if (isUpdateMode) {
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
    } else {
      const newId = Math.max(...products.map(p => p.id)) + 1;
      const newProduct = { ...formData, id: newId, image: "https://picsum.photos/300/250?new" };
      const updatedProducts = [...products, newProduct];
      setProducts(updatedProducts);
      
      const newProductPage = Math.ceil(updatedProducts.length / PRODUCTS_PER_PAGE);
      setNewlyAddedProductInfo({ name: newProduct.name, page: newProductPage });
      setIsNewProductPopupVisible(true);
      
      setCurrentPage(newProductPage);

      setTimeout(() => {
        setIsNewProductPopupVisible(false);
      }, 5000);
    }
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

  const handleSortChange = (e) => {
    const selectedOption = e.target.value;
    setSortOption(selectedOption);

    const sortedProducts = [...products];

    if (selectedOption === "price-asc") {
      sortedProducts.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (selectedOption === "price-desc") {
      sortedProducts.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    } else {
      // Sort by latest (descending ID)
      sortedProducts.sort((a, b) => b.id - a.id);
    }
    setProducts(sortedProducts);
  };

  // Pagination logic to slice products
  const indexOfLastProduct = currentPage * PRODUCTS_PER_PAGE;
  const indexOfFirstProduct = indexOfLastProduct - PRODUCTS_PER_PAGE;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div>
      {/* Banner */}
      <section className="relative">
        <img
          src="https://picsum.photos/1200/300?banner"
          alt="Shop Banner"
          className="w-full h-80 object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2">
          <h1 className="text-white text-4xl font-bold">Shop</h1>
          <p className='text-white text-sm '>Home &gt; Shop</p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        {/* Filter + Sort */}
        <div className="flex flex-wrap justify-between items-center mb-6">
          <div className="text-gray-600">Showing {indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, products.length)} of {products.length} results</div>
          <select
            className="border px-3 py-2 rounded-md"
            value={sortOption}
            onChange={handleSortChange}
          >
            <option value="latest">Sort by latest</option>
            <option value="price-asc">Sort by price: low to high</option>
            <option value="price-desc">Sort by price: high to low</option>
          </select>
        </div>

        {/* Add Product Button */}
        <div className="flex justify-center md:justify-start mb-6">
          <button
            onClick={openAddModal}
            className="bg-yellow-700 text-white px-6 py-3 rounded-md hover:bg-yellow-800"
          >
            Add New Product
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {currentProducts.map((p) => (
            <div
              key={p.id}
              className="group relative bg-white border rounded-lg shadow-sm hover:shadow-md transition"
            >
              <img
                src={p.image}
                alt={p.name}
                className="rounded-t-md w-full h-48 object-cover"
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
              <div className="p-4">
                <h3 className="text-gray-900 font-medium">{p.name}</h3>
                <p className="text-gray-900 font-medium">{p.description}</p>
                <p className="text-gray-600 mt-1">
                  ${p.price}
                </p>
                <button
                  onClick={() => handleAddToCart(p)}
                  className="mt-3 w-full bg-yellow-700 text-white py-2 rounded-md hover:bg-yellow-800"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8 gap-2">
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className={`px-3 py-1 border rounded-md ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-200'}`}
          >
            Previous
          </button>
          {pageNumbers.map(number => (
            <button
              key={number}
              onClick={() => handlePageChange(number)}
              className={`px-3 py-1 border rounded-md ${currentPage === number ? 'bg-yellow-700 text-white' : 'hover:bg-gray-200'}`}
            >
              {number}
            </button>
          ))}
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 border rounded-md ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-200'}`}
          >
            Next
          </button>
        </div>
      </section>

      {/* Feature Icons */}
      <section className="bg-pink-50 py-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <FaAward className="text-3xl mx-auto text-yellow-700" />
            <h4 className="font-semibold mt-2">High Quality</h4>
          </div>
          <div>
            <FaShieldAlt className="text-3xl mx-auto text-yellow-700" />
            <h4 className="font-semibold mt-2">Warranty Protection</h4>
          </div>
          <div>
            <FaShippingFast className="text-3xl mx-auto text-yellow-700" />
            <h4 className="font-semibold mt-2">Free Shipping</h4>
          </div>
          <div>
            <FaHeadset className="text-3xl mx-auto text-yellow-700" />
            <h4 className="font-semibold mt-2">24/7 Support</h4>
          </div>
        </div>
      </section>

      {/* CRUD Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              {isUpdateMode ? "Update Product" : "Add New Product"}
            </h2>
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

        {/* New Product Added Pop-up */}
        {isNewProductPopupVisible && (
          <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-fadeInOut flex items-center justify-between gap-4">
            <p>🎉 "{newlyAddedProductInfo.name}" added on page {newlyAddedProductInfo.page}!</p>
            {currentPage !== newlyAddedProductInfo.page && (
              <button
                onClick={() => handlePageChange(newlyAddedProductInfo.page)}
                className="bg-white/30 text-white px-3 py-1 rounded-md hover:bg-white/50"
              >
                Go to page
              </button>
            )}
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
    </div>
  );
}