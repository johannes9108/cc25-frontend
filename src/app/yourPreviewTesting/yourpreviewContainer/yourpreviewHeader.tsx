import React from 'react'
import './yourpreviewstyling/yourpreviewHeader.css'

export const Yourpreviewheader = () => {
  return (
    <>
<header className="store-header">
  <div className="store-left">
    <h1 className="store-title">🛍 MyStore</h1>
  </div>
  <nav className="store-nav">
    <ul className="store-nav-menu">
      <li>Home</li>
      <li>Products</li>
      <li>Offers</li>
      <li>Contact</li>
    </ul>
  </nav>
  <div className="store-right">
    <button className="store-btn">🔍Search</button>
    <button className="store-btn">🛒 Cart</button>
    <button className="store-btn">👤 Profile</button>
  </div>
</header>
    </>
  )
}
