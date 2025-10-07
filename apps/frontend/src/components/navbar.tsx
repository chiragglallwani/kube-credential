"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAVIGATION = [
  {
    label: "Credentials",
    href: "/credential-issue",
  },
  {
    label: "Verification",
    href: "/verification",
  },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="flex justify-between items-center p-4 w-screen relative">
      {/* Mobile hamburger menu button */}
      <button
        className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
        onClick={toggleMobileMenu}
        aria-label="Toggle mobile menu"
      >
        <span
          className={cn(
            "block w-6 h-0.5 bg-black transition-all duration-300",
            isMobileMenuOpen && "rotate-45 translate-y-1.5",
          )}
        />
        <span
          className={cn(
            "block w-6 h-0.5 bg-black transition-all duration-300",
            isMobileMenuOpen && "opacity-0",
          )}
        />
        <span
          className={cn(
            "block w-6 h-0.5 bg-black transition-all duration-300",
            isMobileMenuOpen && "-rotate-45 -translate-y-1.5",
          )}
        />
      </button>

      {/* Desktop navigation - centered */}
      <div className="hidden md:flex md:w-full items-center justify-center gap-8 relative">
        {/* Sliding background */}
        <div
          className="absolute bg-blue-300 rounded-lg shadow-md transition-all duration-500 ease-in-out"
          style={{
            width: "120px",
            height: "48px",
            left: `${
              pathname === "/" || pathname === "/credential-issue"
                ? "calc(50% - 100px - 32px)" // First item position
                : "calc(50% - 20px + 32px)" // Second item position
            }`,
            top: "0px",
            zIndex: 1,
          }}
        />
        {NAVIGATION.map((item) => (
          <Link
            className={cn(
              "text-black  px-4 py-3 rounded-lg relative z-10 transition-colors duration-300",
              (isActive(item.href) ||
                (pathname === "/" && item.href === "/credential-issue")) &&
                "font-bold text-gray-100",
            )}
            key={item.label}
            href={item.href}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Mobile side menu overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Mobile side menu */}
      <div
        className={cn(
          "fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col pt-16 relative">
          {/* Mobile sliding background */}
          {NAVIGATION.map((item) => (
            <Link
              className={cn(
                "text-black hover:text-gray-600 py-4 px-2 text-lg rounded-lg mx-2 relative z-10 transition-colors duration-300",
                (isActive(item.href) ||
                  (pathname === "/" && item.href === "/credential-issue")) &&
                  "font-bold text-gray-100 shadow-md bg-blue-300 rounded-lg",
              )}
              key={item.label}
              href={item.href}
              onClick={toggleMobileMenu}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
