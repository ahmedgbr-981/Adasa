import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#161616] border-b border-neutral-700 md:px-20">
      <div className="flex items-center justify-between p-3">
        {/* Logo */}
        <Link to='' className="flex items-center">
          <img src={logo} alt="Logo" width={50} />
          <div className="flex flex-col ms-3">
            <span className="text-white text-base">عدسة</span>
            <span className="text-orange-400/80 text-xs">
              عالم التصوير الفوتوغرافي
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center border border-[#262626] rounded-3xl px-5 py-3 text-neutral-500">
            <li>
              <NavLink to="/" className="mx-3">
                الرئيسية
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" className="mx-3">
                المدونة
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="mx-3">
                من نحن
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <span className="cursor-pointer">
            <i className="fa-solid fa-magnifying-glass text-neutral-500"></i>
          </span>
         <Link to='blog'>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg cursor-pointer">
            ابدأ القراءة
          </button></Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl"
        >
          <i className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-neutral-700 bg-[#161616]">
          <ul className="flex flex-col text-center py-4">
            <li className="py-3">
              <NavLink to="/" onClick={() => setIsOpen(false)}>
                الرئيسية
              </NavLink>
            </li>

            <li className="py-3">
              <NavLink to="/blog" onClick={() => setIsOpen(false)}>
                المدونة
              </NavLink>
            </li>

            <li className="py-3">
              <NavLink to="/about" onClick={() => setIsOpen(false)}>
                من نحن
              </NavLink>
            </li>
          </ul>

          <div className="md:hidden flex justify-center gap-4 pb-6">
            <button>
              <i className="fa-solid fa-magnifying-glass text-neutral-500"></i>
            </button>

            <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
              ابدأ القراءة
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
