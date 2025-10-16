"use client";
import React from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
});

const Footer: React.FC = () => {
  return (
    <footer className={`${poppins.className} bg-gray-900 text-gray-300 py-10 mt-16 rounded-t-lg`}>
      <div className="p-8 grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Column 1: Store Info */}
        <div className="space-y-6 col-span-2">
          <h3 className="text-xl font-bold text-white mb-2 rounded-md">
            Store
          </h3>
          <p className="text-sm text-gray-400">
            Welcome to your ultimate shopping destination. From everyday
            essentials to unique finds, we bring you handpicked, high-quality
            products designed to fit your lifestyle. With seamless service, fast
            delivery, and unbeatable value, we make online shopping simple,
            secure, and satisfying.
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="hover:text-white transition duration-300">
              <i className="fab fa-facebook-f"></i>
            </Link>
            <Link href="#" className="hover:text-white transition duration-300">
              <i className="fab fa-twitter"></i>
            </Link>
            <Link href="#" className="hover:text-white transition duration-300">
              <i className="fab fa-instagram"></i>
            </Link>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-6">
          <h3 className="text-white text-lg font-semibold mb-2 rounded-md">
            Categories
          </h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link
                href="/"
                className="hover:text-white transition duration-300"
              >
                Men
              </Link>
            </li>
            <li>
              <Link
                href="/shop"
                className="hover:text-white transition duration-300"
              >
                Women
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="hover:text-white transition duration-300"
              >
                Accessories
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="hover:text-white transition duration-300"
              >
                Bags
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="hover:text-white transition duration-300"
              >
                Furnitures
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-6 text-gray-400">
          <h3 className="text-white text-lg font-semibold mb-2 rounded-md">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                className="hover:text-white transition duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/shop"
                className="hover:text-white transition duration-300"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="hover:text-white transition duration-300"
              >
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Service */}
        <div className="space-y-6 text-gray-400">
          <h3 className="text-white text-lg font-semibold mb-2 rounded-md">
            Customer Service
          </h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/faq"
                className="hover:text-white transition duration-300"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="/shipping"
                className="hover:text-white transition duration-300"
              >
                Shipping & Returns
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="hover:text-white transition duration-300"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition duration-300"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center mt-10 border-t border-gray-700 pt-6">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
