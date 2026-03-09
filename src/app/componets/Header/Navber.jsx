"use client";

import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [dropdown, setDropdown] = useState(false);

  const handleLogin = () => {
    // Demo login (Replace with NextAuth later)
    setUser({
      name: "Mehedi Hasan",
      email: "mehedi@email.com",
    });
  };

  const handleLogout = () => {
    setUser(null);
    setDropdown(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-600">
            MyShop
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/products" className="hover:text-blue-600">Products</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>

            {!user ? (
              <>
                <button
                  onClick={handleLogin}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Login
                </button>
                <Link
                  href="/register"
                  className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-600 hover:text-white"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setDropdown(!dropdown)}
                  className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
                >
                  {user.name}
                </button>

                {dropdown && (
                  <div className="absolute right-0 mt-2 w-52 bg-white shadow-lg rounded-lg p-3 space-y-2">
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <Link
                      href="/add-product"
                      className="block hover:text-blue-600"
                    >
                      Add Product
                    </Link>
                    <Link
                      href="/manage-products"
                      className="block hover:text-blue-600"
                    >
                      Manage Products
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left text-red-500 hover:text-red-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-4 pb-4 space-y-2">
          <Link href="/" className="block">Home</Link>
          <Link href="/products" className="block">Products</Link>
          <Link href="/about" className="block">About</Link>
          <Link href="/contact" className="block">Contact</Link>

          {!user ? (
            <>
              <button
                onClick={handleLogin}
                className="w-full bg-blue-600 text-white py-2 rounded"
              >
                Login
              </button>
              <Link
                href="/register"
                className="block text-center border border-blue-600 py-2 rounded text-blue-600"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <p className="text-sm text-gray-600">{user.email}</p>
              <Link href="/add-product" className="block">
                Add Product
              </Link>
              <Link href="/manage-products" className="block">
                Manage Products
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left text-red-500"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;