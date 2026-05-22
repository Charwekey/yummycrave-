'use client';

import { useCart } from '@/context/CartContext';
import styles from './CartDrawer.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className={styles.overlay} onClick={() => setIsCartOpen(false)}>
      <div className={`${styles.drawer} glass`} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Your <span>Cart</span></h2>
          <button className={styles.close} onClick={() => setIsCartOpen(false)}>&times;</button>
        </div>

        <div className={styles.items}>
          {cart.length === 0 ? (
            <div className={styles.empty}>
              <p>Your cart is empty.</p>
              <Link href="/menu" onClick={() => setIsCartOpen(false)} className="btn-primary">
                Browse Menu
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.name} className={styles.item}>
                <div className={styles.itemImg}>
                  <Image src={item.img} alt={item.name} width={60} height={60} />
                </div>
                <div className={styles.itemDetails}>
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>
                  <div className={styles.itemActions}>
                    <div className={styles.qty}>
                      <button onClick={() => updateQuantity(item.name, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.name, item.quantity + 1)}>+</button>
                    </div>
                    <button className={styles.remove} onClick={() => removeFromCart(item.name)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.total}>
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <Link href="/order" onClick={() => setIsCartOpen(false)} className={styles.checkoutBtn}>
              Checkout Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
