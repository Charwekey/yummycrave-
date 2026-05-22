import Link from "next/link";
import Hero from "@/components/Hero";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />
      
      <section className="section container">
        <div className={styles.sectionHeader}>
          <h2>Chef&apos;s <span>Special</span> Selection</h2>
          <p>Hand-picked seasonal delights crafted for true food enthusiasts.</p>
        </div>
        
        <div className={styles.grid}>
          <div className={`${styles.card} glass`}>
            <div className={styles.cardImgContainer}>
              <img src="/special-fruit-tart-isolated.png" alt="Fruit Tart" className={styles.cardImg} />
            </div>
            <div className={styles.cardBody}>
              <h3>Fruit Tart</h3>
              <p>A crisp, buttery tart crust filled with creamy custard and topped with colorful fresh fruits.</p>
              <div className={styles.cardFooter}>
                <span className={styles.price}>$10.00</span>
                <Link href="/menu/desserts" className={styles.orderBtn}>Order ↗</Link>
              </div>
            </div>
          </div>
          
          <div className={`${styles.card} glass`}>
            <div className={styles.cardImgContainer}>
              <img src="/special-cheeseburger-isolated.png" alt="Cheese Burger" className={styles.cardImg} />
            </div>
            <div className={styles.cardBody}>
              <h3>Cheese Burger</h3>
              <p>Juicy beef patty topped with melted cheese, crisp lettuce, and tangy pickles in a toasted bun.</p>
              <div className={styles.cardFooter}>
                <span className={styles.price}>$20.00</span>
                <Link href="/menu/burgers" className={styles.orderBtn}>Order ↗</Link>
              </div>
            </div>
          </div>
          
          <div className={`${styles.card} glass`}>
            <div className={styles.cardImgContainer}>
              <img src="/special-shawarma-isolated.png" alt="Spicy Shawarma" className={styles.cardImg} />
            </div>
            <div className={styles.cardBody}>
              <h3>Spicy Shawarma</h3>
              <p>Shawarma served with extra spicy sauce and hot peppers for a fiery kick.</p>
              <div className={styles.cardFooter}>
                <span className={styles.price}>$15.00</span>
                <Link href="/menu/shawarma" className={styles.orderBtn}>Order ↗</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className={`${styles.ctaSection} section`}>
        <div className={`${styles.ctaCard} glass container`}>
          <h2>Ready to taste the <span>Difference?</span></h2>
          <p>Join thousands of happy food lovers and start your journey today.</p>
          <button className="btn-primary">Join YummyCrave Now</button>
        </div>
      </section>
      
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <h2 className={styles.logo}>Yummy<span>Crave</span></h2>
              <p>Crafting memories through flavors since 2026.</p>
            </div>
            <div className={styles.footerLinks}>
              <div className={styles.linkGroup}>
                <h4>Platform</h4>
                <Link href="/menu">Menu</Link>
                <Link href="/recipes">Recipes</Link>
                <Link href="/locations">Locations</Link>
              </div>
              <div className={styles.linkGroup}>
                <h4>Company</h4>
                <Link href="/about">About Us</Link>
                <Link href="/careers">Careers</Link>
                <Link href="/partners">Partners</Link>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2026 YummyCrave. All rights reserved.</p>
            <p>Crafted with passion by Queen of Aesthetic Interfaces 👑✨</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
