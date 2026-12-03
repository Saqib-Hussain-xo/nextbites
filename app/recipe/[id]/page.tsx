import Link from "next/link";
import { getRecipe, recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: recipe.id,
  }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    return (
      <main>
        <Link href="/" className="back-link">
          &larr; Back to all recipes
        </Link>
        <div className="empty-state">
          <h1>Recipe not found</h1>
          <p>We could not find a recipe with that ID.</p>
        </div>
      </main>
    );
  }

  return (
    <main>
      <Link href="/" className="back-link">
        &larr; Back to all recipes
      </Link>

      <article className="recipe-detail">
        <div className="recipe-hero">
          <div className="recipe-emoji">{recipe.emoji}</div>
          <div>
            <h1>{recipe.title}</h1>
            <div className="card-meta">
              <span>⏱ {recipe.minutes} min</span>
              <span>{recipe.difficulty}</span>
              <span>{recipe.cuisine}</span>
            </div>
          </div>
        </div>

        <div className="recipe-sections">
          <section className="recipe-section">
            <h2>Ingredients</h2>
            <ul>
              {recipe.ingredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="recipe-section">
            <h2>Steps</h2>
            <ol>
              {recipe.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        </div>
      </article>
    </main>
  );
}
