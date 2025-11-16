import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import {
  Menu,
  X,
  ShoppingCart,
  Heart,
  Tag,
  MapPin,
  Info,
  CreditCard
} from 'lucide-react';

import { useCart } from '../../context/CartContext.jsx';
import DarkModeToggle from '../umkm/DarkModeToggle';
import { useFavorites } from '../umkm/FavoriteSystem';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { favorites } = useFavorites();
  const {
    getCartTotalQuantity,
    disableCheckoutMode,
    getCheckoutTotalQuantity
  } = useCart();

  const totalQuantity = getCartTotalQuantity();
  const checkoutTotalQuantity = getCheckoutTotalQuantity();
  const location = useLocation();
  const navigate = useNavigate();

  // CLICK OUTSIDE HANDLER
  const dropdownRef = useRef(null);
  useEffect(() => {
    if (!isDropdownOpen) return;
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isDropdownOpen]);

  const closeMenu = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  const handleCartClick = () => {
    disableCheckoutMode();
    closeMenu();
  };

  const handleKategoriClick = (e) => {
    e.preventDefault();
    closeMenu();
    if (location.pathname === "/") {
      document.getElementById("kategori")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#kategori");
      setTimeout(() => {
        document.getElementById("kategori")?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  };

  return (
    <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md fixed top-0 left-0 right-0 z-[200] shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">

          {/* LOGO */}
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-green-500 rounded-xl flex items-center justify-center animate-float shadow-lg">
              <span className="text-white font-bold text-xl">🪁</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Depok Local
              </h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">UMKM Sekitar UI</p>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-6">

            <Link to="/" onClick={closeMenu} className="navlink">Beranda</Link>

            <a href="/#kategori" onClick={handleKategoriClick} className="navlink cursor-pointer">
              Kategori
            </a>

            <Link to="/semua-umkm" onClick={closeMenu} className="navlink">
              UMKM
            </Link>

            <DarkModeToggle />

            {/* DROPDOWN */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(prev => !prev)}
                className="text-gray-800 dark:text-gray-300 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                aria-expanded={isDropdownOpen}
              >
                <Menu size={24} />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white dark:bg-gray-800 w-64 rounded-xl shadow-2xl z-[300] animate-scale-in overflow-hidden">
                  <div className="flex flex-col py-2">

                    <Link to="/map" onClick={closeMenu} className="dropitem">
                      <MapPin size={20}/> Peta
                    </Link>

                    <Link to="/tentang" onClick={closeMenu} className="dropitem">
                      <Info size={20}/> Tentang
                    </Link>

                    <div className="border-t dark:border-gray-700 my-1"/>

                    <Link to="/promo" onClick={closeMenu} className="dropitem">
                      <Tag size={20}/> Promo
                    </Link>

                    <Link to="/favorites" onClick={closeMenu} className="dropitem flex justify-between">
                      <span className="flex gap-3"><Heart size={20}/> Favorit</span>
                      {favorites.length > 0 && (
                        <span className="badge">{favorites.length}</span>
                      )}
                    </Link>

                    <Link to="/keranjang" onClick={handleCartClick} className="dropitem flex justify-between">
                      <span className="flex gap-3"><ShoppingCart size={20}/> Keranjang</span>
                      {totalQuantity > 0 && <span className="badge">{totalQuantity}</span>}
                    </Link>

                    <Link to="/checkout" onClick={closeMenu} className="dropitem flex justify-between">
                      <span className="flex gap-3"><CreditCard size={20}/> Checkout</span>
                      {checkoutTotalQuantity > 0 && <span className="badge">{checkoutTotalQuantity}</span>}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/*Tombol Diskon (desktop) */}
            <Link
              to="/promo"
              onClick={closeMenu}
              className="relative inline-flex items-center gap-2 rounded-full font-bold
                        text-white px-5 py-2.5 md:px-6 md:py-2.5
                        bg-gradient-to-r from-yellow-400 to-green-500
                        shadow-lg hover:shadow-xl transition-all
                        hover:scale-[1.02] active:scale-95
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
              aria-label="Lihat Promo & Diskon"
            >
              <Tag size={18} className="shrink-0" />
              <span className="leading-none">Diskon</span>
            </Link>

          </div>

          {/* MOBILE */}
          <div className="md:hidden flex items-center gap-3">
            <DarkModeToggle/>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 dark:text-gray-300">
              {isOpen ? <X size={24}/> : <Menu size={24}/>}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col px-4 py-4 gap-4">

            <Link to="/" onClick={closeMenu} className="mitem">🏠 Beranda</Link>

            <a href="/#kategori" onClick={handleKategoriClick} className="mitem">🎯 Kategori</a>

            <Link to="/semua-umkm" onClick={closeMenu} className="mitem">🏪 UMKM</Link>

            <Link to="/map" onClick={closeMenu} className="mitem"><MapPin size={18}/> Peta</Link>

            <Link to="/promo" onClick={closeMenu} className="mitem"><Tag size={18}/> Promo</Link>

            <Link to="/favorites" onClick={closeMenu} className="mitem"><Heart size={18}/> Favorit</Link>

            <Link to="/keranjang" onClick={handleCartClick} className="mitem"><ShoppingCart size={18}/> Keranjang</Link>

            <Link to="/checkout" onClick={closeMenu} className="mitem"><CreditCard size={18}/> Checkout</Link>

            <Link to="/tentang" onClick={closeMenu} className="mitem"><Info size={18}/> Tentang</Link>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
