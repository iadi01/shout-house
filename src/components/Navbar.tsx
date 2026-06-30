"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { ShoppingBag, User, Menu, X, Calendar } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const { cart, user, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Order Online", href: "/order" },
    { name: "Reservation", href: "/reservation" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/90 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="group flex items-center gap-3">
              <img
                src="/logo.png"
                alt="THE SHOUT HOUSE logo"
                className="h-10 w-10 rounded-full border border-gold-500/20 object-cover transition-all duration-300 group-hover:scale-105"
              />
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-gold-600 via-gold-500 to-gold-700 transition-all duration-300 group-hover:scale-105">
                THE SHOUT HOUSE
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative font-sans text-xs tracking-widest uppercase transition-colors duration-300 hover:text-gold-600 ${
                    isActive ? "text-gold-600 font-bold" : "text-zinc-650"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-[1.5px] w-full bg-gradient-to-r from-gold-500 to-gold-600" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Icons */}
          <div className="hidden md:flex items-center gap-6">
            {/* Reservation Button */}
            <Link
              href="/reservation"
              className="flex items-center gap-2 border border-gold-500 px-4 py-2 text-xs tracking-widest uppercase text-gold-600 rounded-full transition-all duration-300 hover:bg-gold-500 hover:text-white"
            >
              <Calendar className="h-4 w-4" />
              Book Table
            </Link>

            {/* Cart Icon */}
            <Link href="/order" className="relative p-2 text-zinc-600 hover:text-gold-600 transition-colors">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-white ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth/Dashboard */}
            {user ? (
              <Link
                href={user.role === "ADMIN" ? "/admin/dashboard" : "/dashboard"}
                className="p-2 text-zinc-650 hover:text-gold-600 transition-colors"
                title={`Dashboard (${user.name})`}
              >
                <User className="h-5 w-5 text-gold-600" />
              </Link>
            ) : (
              <Link href="/login" className="p-2 text-zinc-600 hover:text-gold-600 transition-colors">
                <User className="h-5 w-5" />
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-4">
            <Link href="/order" className="relative p-2 text-zinc-600 hover:text-gold-600 transition-colors">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-white ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-600 hover:text-gold-600 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-zinc-200">
          <div className="space-y-1 px-4 pb-6 pt-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-3 text-sm font-sans tracking-widest uppercase transition-colors ${
                    isActive ? "text-gold-600 bg-gold-50/50 font-bold" : "text-zinc-600 hover:text-gold-600"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            {/* Actions for Mobile */}
            <div className="border-t border-zinc-250 pt-4 mt-4 flex flex-col gap-3 px-3">
              <Link
                href="/reservation"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 border border-gold-500 py-3 text-xs tracking-widest uppercase text-gold-600 rounded-full hover:bg-gold-500 hover:text-white"
              >
                <Calendar className="h-4 w-4" />
                Book a Table
              </Link>
              {user ? (
                <div className="flex items-center justify-between py-2 text-zinc-600">
                  <Link
                    href={user.role === "ADMIN" ? "/admin/dashboard" : "/dashboard"}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 hover:text-gold-600"
                  >
                    <User className="h-5 w-5" />
                    <span>My Dashboard ({user.name.split(" ")[0]})</span>
                  </Link>
                  <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="text-red-500 text-sm">
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-gold-500 text-white py-3 text-xs tracking-widest uppercase font-bold rounded-full hover:bg-gold-600"
                >
                  <User className="h-4 w-4" />
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
