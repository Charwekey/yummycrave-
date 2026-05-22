'use client';

import { useState, use } from 'react';
import { menuData } from "@/lib/data";
import styles from "./category.module.css";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import OrderModal from "@/components/OrderModal";

export default function CategoryPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { category } = params;
  const items = menuData[category];
  
  const [selectedItem, setSelectedItem] = useState(null);

  if (!items) {
    notFound();
  }

  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1).replace("-", " ");

  // Check if an image is a PNG (transparent background)
  const isPng = (src) => src.toLowerCase().endsWith('.png');

  return (
    <main className={styles.main}>
      <Link href="/menu" className={styles.backBtn}>
        &larr; Back to Categories
      </Link>
      
      <header className={styles.header}>
        <h1>Our <span>{categoryTitle}</span></h1>
        <p>Experience the finest {category} crafted with passion.</p>
      </header>
      
      <div className="container">
        <div className={styles.grid}>
          {items.map((item) => (
            <div key={item.name} className={styles.card}>
              <div className={styles.cardInner}>
                {/* Price Badge */}
                <div className={styles.priceBadge}>
                  <span className={styles.priceLabel}>price</span>
                  <span className={styles.priceValue}>${item.price}</span>
                </div>

                {/* Rating Badge */}
                <div className={styles.ratingBadge}>
                  ⭐ {item.rating}
                </div>

                {/* Floating Food Image */}
                <div className={styles.imageWrapper}>
                  <Image
                    src={item.img}
                    alt={item.name}
                    width={400}
                    height={400}
                    className={isPng(item.img) ? styles.imagePng : styles.image}
                  />
                </div>

                {/* Card Content */}
                <div className={styles.cardContent}>
                  <span className={styles.categoryLabel}>{categoryTitle}</span>
                  <h3>{item.name}</h3>
                  <p className={styles.desc}>{item.desc}</p>
                  <button
                    className={styles.orderBtn}
                    onClick={() => setSelectedItem(item)}
                  >
                    Order Now →
                  </button>
                </div>
              </div>

              {/* Decorative Dots */}
              <div className={styles.decorDots}>
                {Array.from({ length: 15 }).map((_, i) => (
                  <span key={i}></span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <OrderModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </main>
  );
}
