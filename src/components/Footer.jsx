import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t py-8 mt-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-6 text-gray-700">
        <div>
          <h4 className="font-semibold mb-2">Furniro</h4>
          <p className="text-sm">400 University Drive Suite 200 Coral Gables, FL 33134 USA</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Links</h4>
          <ul className="space-y-1 text-sm">
            <li>Home</li>
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Help</h4>
          <ul className="space-y-1 text-sm">
            <li>Payment Options</li>
            <li>Returns</li>
            <li>Privacy Policies</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Newsletter</h4>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 border px-3 py-2 rounded-md"
            />
            <button className="bg-yellow-700 text-white px-4 rounded-md hover:bg-yellow-800">
              Subscribea
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
