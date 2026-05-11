import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaStar, FaHeart } from 'react-icons/fa';
import '../styles/Wishlist.scss';

const Wishlist = ({ wishlistItems, removeFromWishlist, addToCart }) => {
  // Если избранное пусто
  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <div className="wishlist-empty__top-bar">
          <div className="container">
            <div className="wishlist-empty__top-bar-inner">
              <h2>Favorites</h2>
            </div>
          </div>
        </div>
        
        <div className="header__top-separator"></div>
        
        <div className="container">
          <div className="wishlist-empty__content">
            <div className="wishlist-empty__icon-area">
              <div className="wishlist-empty__heart-icon">
                <FaHeart />
              </div>
            </div>
            <h3>Your Favorites List is Empty</h3>
            <p>Save your favorite items here and buy them later!</p>
            <Link to="/" className="wishlist-empty__shop-link">Start Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  // Удалить все товары из избранного
  const deleteAllWishlist = () => {
    wishlistItems.forEach(item => removeFromWishlist(item.id));
  };

  // Товары с плашкой SALE
  const saleItems = [1, 3, 5, 7];

  return (
    <div className="wishlist-filled">
      <div className="wishlist-filled__top-bar">
        <div className="container">
          <div className="wishlist-filled__top-bar-inner">
            <h2>Favorites</h2>
            <button className="wishlist-filled__remove-all-btn" onClick={deleteAllWishlist}>
              REMOVE ALL
            </button>
          </div>
        </div>
      </div>
      
      <div className="header__top-separator"></div>
      
      <div className="container">
        <div className="wishlist-filled__products-grid">
          {wishlistItems.map(item => (
            <div key={item.id} className="wishlist-product-card">
              {/* Плашка SALE */}
              {saleItems.includes(item.id) && (
                <div className="wishlist-product-card__sale-badge">SALE</div>
              )}
              {/* Сердечко удаления */}
              <button 
                className="wishlist-filled__remove-btn"
                onClick={() => removeFromWishlist(item.id)}
              >
                <FaHeart color="#DEAD6F" />
              </button>
              <div className="wishlist-product-card__image-wrapper">
                <img src={`/img/${item.image}`} alt={item.name} />
              </div>
              <h3 className="wishlist-product-card__product-name">{item.name}</h3>
              <div className="wishlist-product-card__rating">
                <FaStar color="#DEAD6F" /> {item.rating.toFixed(1)}
              </div>
              <div className="wishlist-product-card__product-price">${item.price.toFixed(2)}</div>
              <button 
                className="wishlist-filled__add-to-cart-btn"
                onClick={() => addToCart(item)}
              >
                ADD TO CART
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;