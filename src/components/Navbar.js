import React from "react";

const Navbar = ({ cartCount }) => (
  <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
    <a className="navbar-brand" href="/">React Shop</a>
    <div className="ml-auto text-white">🛒 Cart: {cartCount}</div>
  </nav>
);

export default Navbar;
