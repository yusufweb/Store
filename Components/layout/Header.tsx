import React, { useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
});

const Header: React.FC = () => {
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    return (
        <header className={`sticky top-0 z-50 bg-white shadow-md ${poppins.className}`}  >
            <div className="container mx-auto flex items-center justify-between px-10 py-4">
                {/* Brand/Logo */}
                <Link
                    href="/"
                    className="text-2xl font-extrabold text-gray-900 font-inter rounded-md"
                >
                    Store
                </Link>

                {/* Navigation - Hidden on small screens */}
                <nav className="hidden md:flex space-x-6">
                    <Link
                        href="/"
                        className="text-gray-600 hover:text-gray-900 transition duration-300"
                    >
                        Home
                    </Link>
                    <Link
                        href="/shop"
                        className="text-gray-600 hover:text-gray-600 transition duration-300"
                    >
                        Shop
                    </Link>
                    <Link
                        href="/contact"
                        className="text-gray-600 hover:text-gray-600 transition duration-300"
                    >
                        Contact
                    </Link>
                </nav>

                {/* Icons and User Actions */}
                <div className="flex items-center space-x-4">
                    <button className="text-gray-600 hover:text-gray-500 transition duration-300 rounded-md p-2 cursor-pointer">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                    </button>
                    <button className="text-gray-600 hover:text-gray-800 transition duration-300 rounded-md p-2 cursor-pointer">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                            />
                        </svg>
                    </button>
                    <button className="text-gray-600 hover:text-gray-500 transition duration-300 rounded-md p-2 cursor-pointer">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                        </svg>
                    </button>
                </div>

                {/* Mobile menu button - Shown on small screens */}
                <button
                    className="md:hidden text-gray-600 hover:text-gray-600 transition duration-300 rounded-md p-2 cursor-pointer"
                    onClick={() => setMobileNavOpen(true)}
                    aria-label="Open mobile menu"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>
            </div>

            {/* Mobile Navigation Overlay */}
            <div
                className={`fixed inset-0 z-50 bg-black bg-opacity-40 transition-opacity duration-300 ${
                    mobileNavOpen ? "opacity-40 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileNavOpen(false)}
            />

            <nav
                className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
                    mobileNavOpen ? "translate-x-0" : "translate-x-full"
                } flex flex-col p-6 space-y-6 md:hidden`}
            >
                <button
                    className="self-end text-gray-600 hover:text-gray-600 transition duration-300 rounded-md p-2"
                    onClick={() => setMobileNavOpen(false)}
                    aria-label="Close mobile menu"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>
                <Link
                    href="/"
                    className="text-gray-600 hover:text-gray-600 transition duration-300 rounded-md p-2"
                    onClick={() => setMobileNavOpen(false)}
                >
                    Home
                </Link>
                <Link
                    href="/shop"
                    className="text-gray-600 hover:text-gray-600 transition duration-300 rounded-md p-2"
                    onClick={() => setMobileNavOpen(false)}
                >
                    Shop
                </Link>
                <Link
                    href="/contact"
                    className="text-gray-600 hover:text-gray-600 transition duration-300 rounded-md p-2"
                    onClick={() => setMobileNavOpen(false)}
                >
                    Contact
                </Link>
            </nav>
        </header>
    );
};

export default Header;
