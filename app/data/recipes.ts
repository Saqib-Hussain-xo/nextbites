export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: [
      "1 ball fresh pizza dough (about 250g)",
      "1/2 cup crushed San Marzano tomatoes",
      "150g fresh mozzarella, sliced",
      "8–10 fresh basil leaves",
      "1 tbsp extra-virgin olive oil",
      "1/2 tsp sea salt",
    ],
    steps: [
      "Preheat your oven to 475°F (245°C) with a pizza stone or inverted baking sheet inside.",
      "Stretch the dough into a 12-inch circle on a lightly floured surface.",
      "Spread the crushed tomatoes evenly over the dough, leaving a 1-inch border, and sprinkle with sea salt.",
      "Top with sliced fresh mozzarella and drizzle with olive oil.",
      "Bake for 10–12 minutes until the crust is golden and the cheese is bubbling.",
      "Scatter fresh basil leaves over the hot pizza, slice, and serve immediately.",
    ],
  },
  {
    id: "classic-cheeseburger",
    title: "Classic Cheeseburger",
    emoji: "🍔",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "200g ground beef (80/20 blend)",
      "2 slices sharp cheddar cheese",
      "1 brioche burger bun, halved",
      "2 leaves crisp iceberg lettuce",
      "2 slices ripe tomato",
      "2 tbsp burger sauce or mayo-ketchup",
      "Salt and freshly cracked black pepper",
    ],
    steps: [
      "Shape the ground beef into a patty slightly wider than the bun and season generously with salt and pepper.",
      "Sear the patty in a hot cast-iron skillet for 3–4 minutes per side.",
      "Lay the cheddar slices on top during the last minute of cooking and cover briefly to melt.",
      "Toast the brioche bun cut-side down in the skillet until golden.",
      "Spread burger sauce on the bottom bun, add lettuce, tomato, the cheesy patty, and top with the bun.",
    ],
  },
  {
    id: "spicy-ramen-bowl",
    title: "Spicy Ramen Bowl",
    emoji: "🍜",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Japanese",
    ingredients: [
      "2 packs fresh ramen noodles",
      "4 cups rich chicken or vegetable broth",
      "2 tbsp chili crisp or sriracha",
      "1 tbsp white miso paste",
      "2 soft-boiled eggs, halved",
      "1 cup baby spinach",
      "2 scallions, thinly sliced",
    ],
    steps: [
      "Simmer the broth in a medium pot and whisk in the miso paste and chili crisp.",
      "Cook the ramen noodles in a separate pot of boiling water according to package directions, then drain.",
      "Divide the noodles between two deep bowls and ladle the spicy broth over them.",
      "Top with baby spinach, halved soft-boiled eggs, and sliced scallions before serving hot.",
    ],
  },
  {
    id: "fresh-garden-tacos",
    title: "Fresh Garden Tacos",
    emoji: "🌮",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "6 small corn tortillas",
      "1 can (400g) black beans, drained and rinsed",
      "1 ripe avocado, diced",
      "1 cup cherry tomatoes, quartered",
      "1/4 cup fresh cilantro, chopped",
      "1 lime, juiced",
      "1/2 tsp ground cumin",
    ],
    steps: [
      "Warm the black beans in a small saucepan with ground cumin and a pinch of salt for 5 minutes.",
      "Toss the diced avocado, cherry tomatoes, cilantro, and lime juice in a bowl to make a fresh salsa.",
      "Char the corn tortillas lightly in a dry skillet for 30 seconds per side.",
      "Fill each tortilla with warm black beans and spoon the fresh avocado salsa on top.",
    ],
  },
  {
    id: "creamy-pasta-alfredo",
    title: "Creamy Pasta Alfredo",
    emoji: "🍝",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "300g fettuccine pasta",
      "3 tbsp unsalted butter",
      "2 cloves garlic, minced",
      "1 cup heavy cream",
      "1 cup freshly grated Parmesan cheese",
      "Salt and black pepper to taste",
      "2 tbsp fresh parsley, chopped",
    ],
    steps: [
      "Boil fettuccine in salted water until al dente, reserving 1/2 cup of pasta water before draining.",
      "Melt butter in a large pan over medium heat and sauté garlic for 1 minute until fragrant.",
      "Pour in the heavy cream and simmer gently for 3 minutes until slightly thickened.",
      "Stir in the Parmesan cheese until smooth, then toss in the cooked fettuccine and a splash of pasta water.",
      "Season with black pepper, garnish with parsley, and serve warm.",
    ],
  },
  {
    id: "sushi-roll-platter",
    title: "Sushi Roll Platter",
    emoji: "🍣",
    minutes: 45,
    difficulty: "Hard",
    cuisine: "Japanese",
    ingredients: [
      "2 cups sushi rice, cooked and seasoned",
      "4 sheets nori seaweed",
      "150g sushi-grade salmon, sliced into strips",
      "1/2 English cucumber, julienned",
      "1/2 ripe avocado, sliced",
      "2 tbsp soy sauce and pickled ginger for serving",
    ],
    steps: [
      "Lay a nori sheet shiny-side down on a bamboo rolling mat.",
      "Spread a thin, even layer of seasoned sushi rice over the nori, leaving a 1-inch strip at the top.",
      "Arrange salmon, cucumber, and avocado horizontally along the center of the rice.",
      "Roll tightly using the bamboo mat, sealing the top edge with a dab of water.",
      "Slice each roll into 8 even pieces with a sharp, damp knife and serve with soy sauce and ginger.",
    ],
  },
  {
    id: "berry-pancake-stack",
    title: "Berry Pancake Stack",
    emoji: "🥞",
    minutes: 15,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "1 cup all-purpose flour",
      "1 tbsp sugar",
      "1 tsp baking powder",
      "1 cup milk",
      "1 large egg",
      "1/2 cup mixed blueberries and strawberries",
      "Maple syrup for serving",
    ],
    steps: [
      "Whisk flour, sugar, baking powder, and a pinch of salt in a bowl.",
      "Beat in the milk and egg until the batter is mostly smooth with a few small lumps.",
      "Pour 1/4 cup batter per pancake onto a greased skillet over medium heat and dot with berries.",
      "Flip when bubbles form on the surface and cook 1–2 minutes more until golden.",
      "Stack high and drizzle generously with warm maple syrup.",
    ],
  },
  {
    id: "aromatic-chicken-curry",
    title: "Aromatic Chicken Curry",
    emoji: "🍛",
    minutes: 40,
    difficulty: "Medium",
    cuisine: "Indian",
    ingredients: [
      "500g boneless chicken thighs, cubed",
      "1 large onion, finely chopped",
      "3 cloves garlic and 1 tbsp fresh ginger, minced",
      "2 tbsp curry powder",
      "1 can (400ml) coconut milk",
      "1 cup crushed tomatoes",
      "Steamed basmati rice for serving",
    ],
    steps: [
      "Sauté chopped onion in a deep pan with oil until golden brown, about 6 minutes.",
      "Add garlic, ginger, and curry powder, stirring for 1 minute until aromatic.",
      "Add the chicken cubes and sear until lightly browned on all sides.",
      "Stir in crushed tomatoes and coconut milk, then simmer gently for 20 minutes until the chicken is tender.",
      "Serve hot over steamed basmati rice.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((r) => r.id === id);
}
