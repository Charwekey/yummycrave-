'use client';

import { useState, useEffect } from 'react';
import styles from './Modal.module.css';
import Image from 'next/image';

import { useCart } from '@/context/CartContext';

export default function OrderModal({ item, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    if (item) {
      setQuantity(1);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [item]);

  if (!item) return null;

  const handleAddToCart = () => {
    addToCart(item, quantity);
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains(styles.overlay)) onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={`${styles.modal} glass`}>
        <button className={styles.close} onClick={onClose}>&times;</button>
        <h3>Order Details</h3>
        
        <div className={styles.itemInfo}>
          <div className={styles.imgWrap}>
            <Image src={item.img} alt={item.name} width={100} height={100} objectFit="cover" />
          </div>
          <div>
            <h4>{item.name}</h4>
            <span className={styles.price}>${item.price}</span>
          </div>
        </div>
        
        <div className={styles.qtyBox}>
          <label>Quantity</label>
          <div className={styles.qtySelector}>
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(Math.min(20, quantity + 1))}>+</button>
          </div>
        </div>
        
        <div className={styles.total}>
          <span>Total</span>
          <span>${(item.price * quantity).toFixed(2)}</span>
        </div>
        
        <button className={styles.checkoutBtn} onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
