'use client';

import { useState } from 'react';
import { recipeData } from "@/lib/data";
import styles from "./recipes.module.css";
import Image from "next/image";
import RecipeModal from "@/components/RecipeModal";

export default function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Delicious <span>Recipes</span></h1>
        <p>Discover step-by-step recipes to recreate your favorite meals at home.</p>
      </header>
      
      <div className="container">
        <div className={styles.grid}>
          {recipeData.map((recipe) => (
            <div key={recipe.title} className={`${styles.card} glass`}>
              <div className={styles.imageWrapper}>
                <Image src={recipe.img} alt={recipe.title} width={400} height={300} className={styles.image} />
              </div>
              <div className={styles.cardBody}>
                <h3>{recipe.title}</h3>
                <div className={styles.stars}>{"⭐".repeat(recipe.stars)}</div>
                <button 
                  className={styles.viewBtn}
                  onClick={() => setSelectedRecipe(recipe)}
                >
                  View Recipe ↗
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <RecipeModal 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
      />
    </main>
  );
}
