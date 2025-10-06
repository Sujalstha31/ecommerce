"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, User } from "lucide-react";

export default function Header() {
  const pathname = usePathname(); // get current URL path

  const navItems = [
    { name: "HOME", path: "/home" },
    { name: "SERVICES", path: "/services" },
    { name: "PRODUCTS", path: "/products" },
    { name: "ABOUT US", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <header className="w-full bg-transparent py-4">
      <div className="max-w-7xl mx-auto pt-10 relative flex items-center">
        {/* Left: Logo */}
        <div className="text-2xl font-bold text-black cursor-pointer">
          DECOR
        </div>

        {/* Center: Nav */}
        <nav className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 space-x-8 text-gray-700 font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className={`hover:text-black transition-all duration-200 ${
                pathname === item.path
                  ? "text-blue-600 -translate-y-1 font-semibold border-b-2 border-blue-600 pb-1"
                  : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right: Icons */}
        <div className="flex items-center space-x-4 ml-auto">
          <Search
            size={24}
            className="text-gray-700 hover:text-blue-600 cursor-pointer"
          />
          <User
            size={24}
            className="text-gray-700 hover:text-blue-600 cursor-pointer"
          />
          <ShoppingBag
            size={24}
            className="text-gray-700 hover:text-blue-600 cursor-pointer"
          />
        </div>
      </div>
    </header>
  );
}
