'use client';

import { useEffect } from 'react';
import styles from './Modal.module.css';

export default function RecipeModal({ recipe, onClose }) {
  useEffect(() => {
    if (recipe) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [recipe]);

  if (!recipe) return null;

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains(styles.overlay)) onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={`${styles.modal} glass ${styles.recipeModal}`}>
        <button className={styles.close} onClick={onClose}>&times;</button>
        <h3>{recipe.title}</h3>
        
        <div className={styles.recipeContent}>
          <h4>Ingredients</h4>
          <ul>
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx}>{ing}</li>
            ))}
          </ul>
          
          <h4>Instructions</h4>
          <ol>
            {recipe.instructions.map((ins, idx) => (
              <li key={idx}>{ins}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
