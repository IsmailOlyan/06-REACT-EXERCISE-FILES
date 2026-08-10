import React, { useContext } from 'react';
import CartContext from './CartContext'; // Fixed import path

function ProductItem({ itemId, itemName, price }) {
  const { addToCart } = useContext(CartContext);

  const handleAdd = () => {
    addToCart({ id: itemId, name: itemName, price });
  };

  return (
    <div>
      <p>Item Name: <br /> <strong>{itemName}</strong></p>
      <p>Item Price: <br /> <strong> ${price}</strong> </p>
      <button onClick={handleAdd}>Add to Cart</button>
    </div>
  );
}

export default ProductItem;