'use client';

import { useState } from 'react';
import styles from "./menu.module.css";
import Link from "next/link";
import Image from "next/image";

const allCategories = [
  { name: "Burgers", slug: "burgers", img: "/vanilla/classic-burger-iso.png" },
  { name: "Drinks", slug: "drinks", img: "/vanilla/drink-iso.png" },
  { name: "Desserts", slug: "desserts", img: "/vanilla/chocolate-cake-iso.png" },
  { name: "Pancakes", slug: "pancakes", img: "/vanilla/pancakes-iso.png" },
  { name: "Shawarma", slug: "shawarma", img: "/vanilla/shawarma-iso.png" },
  { name: "Main Courses", slug: "main-courses", img: "/vanilla/maincourse-iso.png" },
];

export default function MenuPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = allCategories[activeIndex];
  
  const handleSelect = (index) => {
    setActiveIndex(index);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % allCategories.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? allCategories.length - 1 : prev - 1));
  };

  return (
    <main className={styles.main}>
      {/* Header & Title */}
      <header className={styles.header}>
        <h1>Our <span>Signature</span> Menu</h1>
        <p>A curated collection of culinary masterpieces.</p>
      </header>

      {/* Planet System Container (clips the bottom half, allows page to scroll) */}
      <div className={styles.planetSystem}>
        
        {/* Navigation Arrows */}
        <div className={`${styles.navArrow} ${styles.navLeft}`} onClick={handlePrev}>
          &#10094;
        </div>
        <div className={`${styles.navArrow} ${styles.navRight}`} onClick={handleNext}>
          &#10095;
        </div>

        {/* Concentric Orbit Lines */}
        <div className={styles.orbitLine3}></div>
        <div className={styles.orbitLine1}></div>
        
        <div className={styles.orbitLine2}>
        {/* Planet Text Labels (Positioned exactly on orbitLine2) */}
        {/* We duplicate the array to fill the circle with 12 items, reducing the space between them by half! */}
        {[...allCategories, ...allCategories].map((cat, index) => {
          // Distribute all 12 items evenly around the 360 degree circle.
          const angle = (360 / 12) * index;
          const isCategoryActive = index % allCategories.length === activeIndex;
          
          return (
            <div 
              key={`${cat.slug}-${index}`} 
              className={styles.planetWrapper}
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <div 
                className={`${styles.planetText} ${isCategoryActive ? styles.active : ''}`}
                onClick={() => handleSelect(index % allCategories.length)}
              >
                {isCategoryActive && <span className={styles.activeDot}></span>}
                {cat.name}
              </div>
            </div>
          );
        })}
      </div>

        {/* Bottom Dome Image (The "Sun") */}
        <div className={styles.bottomDome}>
          <Image 
            key={activeCategory.slug} // Key forces re-render for CSS transition/animation
            src={activeCategory.img} 
            alt={activeCategory.name} 
            width={600} 
            height={600} 
            className={styles.domeImage} 
            unoptimized
          />
        </div>

        <Link href={`/menu/${activeCategory.slug}`} className={styles.domeExploreBtn}>
          Explore {activeCategory.name} ↗
        </Link>
      </div>
    </main>
  );
}
