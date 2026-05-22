'use client';

import { useCart } from "@/context/CartContext";
import styles from "./order.module.css";
import Link from "next/link";

export default function OrderPage() {
  const { cart, cartTotal, clearCart } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert('Order confirmed! Thank you for choosing YummyCrave.');
    clearCart();
    e.target.reset();
  };

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Complete your <span>Order</span></h1>
        <p>Fill in your details to get your delicious meal delivered.</p>
      </header>
      
      <div className={`${styles.container} container`}>
        <div className={styles.layout}>
          <div className={`${styles.card} glass`}>
            <h2>Delivery <span>Details</span></h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.group}>
                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>
              <div className={styles.group}>
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter your phone number" required />
              </div>
              <div className={styles.group}>
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>
              <div className={styles.group}>
                <label>Delivery Address</label>
                <input type="text" placeholder="Enter your address" required />
              </div>
              <button type="submit" className="btn-primary">Confirm Order</button>
            </form>
          </div>

          <div className={`${styles.summary} glass`}>
            <h3>Order <span>Summary</span></h3>
            <div className={styles.itemList}>
              {cart.length === 0 ? (
                <p>No items in cart.</p>
              ) : (
                cart.map(item => (
                  <div key={item.name} className={styles.item}>
                    <span>{item.name} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>
            <div className={styles.total}>
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <Link href="/menu" className={styles.backBtn}>
              &larr; Back to Menu
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
