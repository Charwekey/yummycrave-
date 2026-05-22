'use client';

import { useState, useEffect } from 'react';
import styles from './Hero.module.css';
import Image from 'next/image';

const slides = [
  {
    image: "/hero-burger-isolated.png",
    name: "Truffle Wagyu",
    tag: "New Arrival",
    title: "Where Taste Meets",
    span: "Sophistication"
  },
  {
    image: "/hero-pasta-isolated.png",
    name: "Prawn Linguine",
    tag: "Chef's Choice",
    title: "The Art of",
    span: "Italian Flavors"
  },
  {
    image: "/hero-dessert-isolated.png",
    name: "Lava Gold",
    tag: "Seasonal",
    title: "Decadence in",
    span: "Every Bite"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.dot}></span> - ESTABLISHED 2026
          </div>
          <h1 className={styles.title}>
            {slide.title} <span>{slide.span}</span>
          </h1>
          <p className={styles.subtitle}>
            Experience the art of culinary excellence. From gourmet burgers to handcrafted desserts, we bring world-class flavors right to your table.
          </p>
          <div className={styles.actions}>
            <button className="btn-primary" onClick={() => window.location.href = '/menu'}>Get Started</button>
            <button className="btn-outline" onClick={() => window.location.href = '/menu'}>
              View Menu <span className={styles.arrow}>↗</span>
            </button>
          </div>
        </div>
        
        <div className={styles.visual}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageContainer}>
              {slides.map((s, index) => (
                <Image 
                  key={index}
                  src={s.image} 
                  alt={s.name} 
                  width={600} 
                  height={600} 
                  priority
                  className={`${styles.mainImage} ${index === currentSlide ? styles.active : ''}`}
                />
              ))}
            </div>
            
            {/* Floating Glass Card */}
            <div className={`${styles.floatingCard} glass`}>
              <div className={styles.cardHeader}>
                <span className={styles.tag}>{slide.tag}</span>
                <span className={styles.year}>2026</span>
              </div>
              <h3>{slide.name}</h3>
              <div className={styles.cardPreview}>
                <div className={styles.previewLine}></div>
                <button className={styles.miniBtn} onClick={() => window.location.href = '/menu'}>↗</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Partners/Featured Section at the bottom */}
      <div className={styles.partners}>
        <span className={styles.partnerLabel}>Our Specialties</span>
        <div className={styles.partnerIcons}>
          <span className={currentSlide === 0 ? styles.highlight : ''}>Artisan Burgers</span>
          <span className={currentSlide === 1 ? styles.highlight : ''}>Fresh Pasta</span>
          <span className={currentSlide === 2 ? styles.highlight : ''}>Gourmet Desserts</span>
          <span>Craft Drinks</span>
        </div>
      </div>
    </section>
  );
}
