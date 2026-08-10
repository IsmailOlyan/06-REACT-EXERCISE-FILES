import React, { useState } from 'react';
import CartContext from './CartContext'; 
import ProductItem from './ProductItem';
import CartSummary from './CartSummary';

const Product = () => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => { 
    setCartItems([...cartItems, item]);
  };

  const removeFromCart = (itemId) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
  };

  const value = { cartItems, addToCart, removeFromCart };

  return (
    <CartContext.Provider value={value}>
      <ProductItem itemId={1} itemName="Airpods Pro" price={149.99} />
      <ProductItem itemId={2} itemName="IPad Mini 4" price={499.99} />
      <CartSummary />
    </CartContext.Provider>
  );
}

export default Product;