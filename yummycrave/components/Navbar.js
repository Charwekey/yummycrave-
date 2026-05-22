'use client';

import styles from './Navbar.module.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();

  const pathname = usePathname();

  return (
    <>
      <nav className={`${styles.nav} glass`}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            Yummy<span>Crave</span>
          </Link>
          
          <div className={styles.links}>
            <Link href="/" className={pathname === '/' ? styles.activeLink : ''}>Home</Link>
            <Link href="/menu" className={pathname.startsWith('/menu') ? styles.activeLink : ''}>Menu</Link>
            <Link href="/recipes" className={pathname.startsWith('/recipes') ? styles.activeLink : ''}>Recipes</Link>
            <Link href="/contact" className={pathname.startsWith('/contact') ? styles.activeLink : ''}>Contact</Link>
          </div>
          
          <div className={styles.actions}>
            <button className={styles.cartBtn} onClick={() => setIsCartOpen(true)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </button>
            <Link href="/login" className={styles.login}>Login</Link>
            <Link href="/signup" className="btn-primary">
              Sign Up <span className={styles.arrow}>↗</span>
            </Link>
          </div>
        </div>
      </nav>
      <CartDrawer />
    </>
  );
}
