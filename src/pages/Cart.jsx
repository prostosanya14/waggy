import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaStar, FaHeart, FaRegHeart } from 'react-icons/fa';
import '../styles/Cart.scss';

const Cart = ({ cartItems, removeFromCart, updateQuantity, toggleWishlist, isInWishlist }) => {
  const [selectedItems, setSelectedItems] = useState([]);

  // Выбрать/снять товар
  const toggleSelectItem = (itemId) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  
  // Удалить выбранные товары
  const deleteSelectedItems = () => {
    selectedItems.forEach(id => removeFromCart(id));
    setSelectedItems([]);
  };

  // Если корзина пуста
  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty__top-bar">
          <div className="container">
            <div className="cart-empty__top-bar-inner">
              <h2>Cart</h2>
              <div className="cart-empty__action-buttons">
                <button className="cart-empty__delete-selected-btn">DELETE SELECTED ONES</button>
                <button className="cart-empty__delete-all-btn">DELETE ALL PRODUCTS</button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container">
          <div className="cart-empty__content">
            <div className="cart-empty__icon-area">
              <img src="/img/decor.svg" alt="paw" className="cart-empty__decor-paw cart-empty__decor-paw--right" />
              <img src="/img/decor.svg" alt="paw" className="cart-empty__decor-paw cart-empty__decor-paw--left" />
              <div className="cart-empty__cart-icon">
                <FaShoppingCart />
              </div>
            </div>
            <h3>The Shopping Cart Is Empty For Now</h3>
            <p>Check Out The Main Page – We've Collected Some Products That You Might Like</p>
            <Link to="/" className="cart-empty__shop-link">SHOPPING</Link>
          </div>
        </div>
      </div>
    );
  }

  // Корзина с товарами
  const totalProducts = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const allSelected = selectedItems.length === cartItems.length;

  const deleteAllProducts = () => {
    cartItems.forEach(item => removeFromCart(item.id));
    setSelectedItems([]);
  };

  return (
    <div className="cart-filled">
      {/* Верхняя полоска */}
      <div className="cart-filled__top-bar">
        <div className="container">
          <div className="cart-filled__top-bar-inner">
            <h2>Cart</h2>
            <div className="cart-filled__action-buttons">
              <button className="cart-filled__delete-selected-btn" onClick={deleteSelectedItems}>DELETE SELECTED ONES</button>
              <button className="cart-filled__delete-all-btn" onClick={deleteAllProducts}>DELETE ALL PRODUCTS</button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container">
        
        {/* Сетка товаров как на главной странице */}
        <div className="cart-filled__products-grid">
          {cartItems.map(item => (
            <div key={item.id} className="cart-product-card">
              {/* Чекбокс в левом верхнем углу */}
              <div className="cart-product-card__checkbox-area">
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item.id)}
                  onChange={() => toggleSelectItem(item.id)}
                  className="cart-product-card__checkbox"
                />
              </div>
              <div className="cart-product-card__image-wrapper">
                <img src={`/img/${item.image}`} alt={item.name} />
              </div>
              <h3 className="cart-product-card__product-name">{item.name}</h3>
              <div className="cart-product-card__rating">
                <FaStar color="#DEAD6F" /> {item.rating.toFixed(1)}
              </div>
              <div className="cart-product-card__product-price">${item.price.toFixed(2)}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="cart-filled__quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <button 
                  className="cart-filled__favorite-btn"
                  onClick={() => toggleWishlist(item)}
                >
                  {isInWishlist(item.id) ? <FaHeart color="#DEAD6F" /> : <FaRegHeart />}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Нижняя полоска с итогом */}
        <div className="cart-filled__bottom-bar">
          <div className="cart-filled__bottom-bar-inner">
            <div className="cart-filled__summary-info">
              <span>Total:</span>
              <span>{totalProducts} products</span>
              <span className="cart-filled__total-amount">${totalPrice.toFixed(2)}</span>
            </div>
            <button className="cart-filled__order-button">PLACE AN ORDER</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;