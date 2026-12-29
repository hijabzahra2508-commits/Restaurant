export const IMAGES = {
  heroMainDish: '/src/assets/images/hero_main_dish_1798565589747.jpg',
  heroSoupBowl: '/src/assets/images/hero_soup_bowl_1798565590124.jpg',
  chefPlatingFood: '/src/assets/images/chef_plating_food_1798565590687.jpg',
  featuredPearSalad: '/src/assets/images/featured_pear_salad_1798565591113.jpg',
  featuredAsparagusBowl: '/src/assets/images/featured_asparagus_bowl_1798565591133.jpg',
  recipeRoastedLamb: '/src/assets/images/recipe_roasted_lamb_1798565590923.jpg',
  menuHeroInterior: '/src/assets/images/menu_hero_interior_1798566134025.jpg',
  menuStarterSalad: '/src/assets/images/menu_starter_salad_1798566135536.jpg',
  menuMainsSteak: '/src/assets/images/menu_mains_steak_1798566137274.jpg',
  menuPastriesDrinks: '/src/assets/images/menu_pastries_drinks_1798566136599.jpg',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Recipes', href: '#recipes' },
  { label: 'Contact', href: '#contact' },
];

export type MenuCategory = 'All' | 'Starters' | 'Mains' | 'Soups & Sides';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'All'>;
  name: string;
  price: number;
  description: string;
  dietary?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cod-fillet',
    category: 'Mains',
    name: 'Deep Sea Snow White Cod Fillet',
    price: 20,
    description:
      'Pan-seared wild cod with warm lemon-thyme broth, shaved fennel, and heirloom baby greens.',
    dietary: 'Gluten-Free',
  },
  {
    id: 'steak-rosemary',
    category: 'Mains',
    name: 'Steak With Rosemary Butter',
    price: 22,
    description:
      'Pasture-raised prime cut finished with charred rosemary, roasted shallots, and whipped garlic parsnip.',
    dietary: 'High Protein',
  },
  {
    id: 'cucumber-salad',
    category: 'Starters',
    name: 'Cucumber Salad',
    price: 18,
    description:
      'Crisp garden cucumbers tossed with toasted black sesame, fresh dill, mint oil, and aged rice vinegar.',
    dietary: 'Plant-Based',
  },
  {
    id: 'natural-wine-pairing',
    category: 'Soups & Sides',
    name: 'Natural Wine Pairing',
    price: 90,
    description:
      'Three organic biodynamic pours curated alongside our seasonal tasting plates by our cellar sommelier.',
    dietary: 'Curated Flight',
  },
  {
    id: 'pear-tartare',
    category: 'Starters',
    name: 'Charred Pear & Endive Plate',
    price: 16,
    description:
      'Thinly sliced orchard pear over peppery microgreens, crushed walnuts, and cold-pressed walnut vinaigrette.',
    dietary: 'Vegetarian',
  },
  {
    id: 'garden-herb-chowder',
    category: 'Soups & Sides',
    name: 'Creamy Garden Herb Soup',
    price: 14,
    description:
      'Velvety potato and spring pea soup scented with fresh thyme, cracked pepper, and raw green olive oil.',
    dietary: 'Plant-Based',
  },
];

export interface FeatureItem {
  id: string;
  icon: 'fish' | 'carrot' | 'leaf';
  title: string;
  description: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'fresh-ingredients',
    icon: 'fish',
    title: 'Fresh Ingredients',
    description:
      'Daily harvests sourced directly from local organic growers and sustainable coastal fisheries.',
  },
  {
    id: 'healthy-cooking',
    icon: 'carrot',
    title: 'Healthy Cooking',
    description:
      'Gentle roasting, cold-pressed oils, and vibrant whole herbs that preserve natural flavor and vitality.',
  },
  {
    id: 'quality-service',
    icon: 'leaf',
    title: 'Quality Service',
    description:
      'Calm, attentive hospitality in an unhurried dining room designed around thoughtful seasonal meals.',
  },
];

export interface FeaturedDish {
  id: string;
  badge: string;
  image: string;
  imageAlt: string;
  author: string;
  authorInitials: string;
  date: string;
  readTime: string;
  title: string;
  description: string;
  price: number;
  calories: string;
  ingredients: string[];
  story: string;
}

export const FEATURED_DISHES: FeaturedDish[] = [
  {
    id: 'pear-white-fish',
    badge: 'Seasonal',
    image: IMAGES.featuredPearSalad,
    imageAlt: 'Seared white fish served with crisp sliced green pear, microgreens, and toasted sesame seeds',
    author: 'Julie Christie',
    authorInitials: 'JC',
    date: 'October 17, 2026',
    readTime: '3 min read',
    title: 'Crisp Pear & Seared White Fish With Microgreens',
    description:
      'Sweet orchard pear balances tender pan-seared cod finished with toasted sesame and young garden herbs.',
    price: 26,
    calories: '420 kcal',
    ingredients: [
      'Wild-caught snow white cod fillet',
      'Ripe green Anjou pear, shaved thin',
      'Organic pea tendrils & red vein sorrel',
      'Toasted white and black sesame seeds',
      'Cold-pressed Meyer lemon olive oil',
    ],
    story:
      'We pair crisp late-autumn pear with barely seared white fish to let sweetness, acidity, and gentle salinity harmonize without heavy sauces. Every plate is finished tableside with flaky sea salt and morning-picked garden herbs.',
  },
  {
    id: 'grilled-asparagus',
    badge: 'Signature',
    image: IMAGES.featuredAsparagusBowl,
    imageAlt: 'Grilled vibrant green asparagus spears drizzled with olive oil in a dark walnut wooden bowl',
    author: 'Dianne Russell',
    authorInitials: 'DR',
    date: 'October 22, 2026',
    readTime: '4 min read',
    title: 'Charred Asparagus With Olive Oil & Sea Salt',
    description:
      'Tender spring spears blistered over open oak embers and dressed simply with lemon zest and sea salt.',
    price: 17,
    calories: '190 kcal',
    ingredients: [
      'Pencil-thin organic green asparagus',
      'First-harvest extra virgin olive oil',
      'Freshly grated organic lemon zest',
      'Maldon flaky sea salt & cracked pepper',
      'Chopped lemon thyme leaves',
    ],
    story:
      'Simplicity rewards exceptional produce. Arriving within hours of harvest, our asparagus spears are briefly kissed by oak fire so they stay snappy at the center while picking up subtle smoky depth.',
  },
];

export interface RecipeCardItem {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  prepTime: string;
  calories: string;
  servings: string;
  ingredients: string[];
  steps: string[];
}

export const RECIPES: RecipeCardItem[] = [
  {
    id: 'starters-recipe',
    category: 'Starters',
    title: 'Cod & Pear Citrus Plate',
    shortDescription:
      'Light protein paired with crisp fiber-rich pear and bright garden herbs for steady afternoon energy.',
    image: IMAGES.featuredPearSalad,
    imageAlt: 'Light starter plate of seared white fish with thin sliced pear and herbs',
    imagePosition: 'object-[55%_50%]',
    prepTime: '18 mins',
    calories: '380 kcal',
    servings: '2 servings',
    ingredients: [
      '2 sustainable white fish fillets (150g each)',
      '1 firm green pear, cored and thinly sliced',
      '2 cups assorted microgreens and dill fronds',
      '1 tbsp toasted mixed sesame seeds',
      '2 tbsp extra virgin olive oil & juice of half a lemon',
    ],
    steps: [
      'Pat the fish fillets completely dry and season lightly with flaky sea salt and cracked white pepper.',
      'Warm 1 tablespoon olive oil in a skillet over medium-high heat and sear the fish 3 minutes per side until golden and tender.',
      'Fan the thinly sliced green pear alongside the fish on warmed matte plates.',
      'Crown with microgreens, toasted sesame seeds, and a generous drizzle of lemon olive oil.',
    ],
  },
  {
    id: 'mains-recipe',
    category: 'Mains',
    title: 'Herb-Crusted Lamb & Carrots',
    shortDescription:
      'Iron-rich roasted lamb chops balanced with caramelized heirloom carrots and charred green scallions.',
    image: IMAGES.recipeRoastedLamb,
    imageAlt: 'Herb-crusted roasted lamb chops with rainbow heirloom carrots and rosemary',
    imagePosition: 'object-center',
    prepTime: '35 mins',
    calories: '540 kcal',
    servings: '2 servings',
    ingredients: [
      '4 pasture-raised lamb rib chops',
      '6 heirloom carrots (orange, purple, yellow)',
      '4 young green scallions, trimmed',
      '1/3 cup finely chopped rosemary, parsley & thyme',
      '2 tbsp olive oil and 2 crushed garlic cloves',
    ],
    steps: [
      'Preheat oven to 400°F (200°C). Toss heirloom carrots with olive oil, sea salt, and thyme; roast for 22 minutes until tender.',
      'Press chopped herb mixture and garlic gently over the brushed lamb chops.',
      'Sear lamb in a hot cast-iron pan for 2–3 minutes per side, adding scallions during the final minute.',
      'Rest lamb for 5 minutes before plating with warm rainbow carrots and fresh rosemary sprigs.',
    ],
  },
  {
    id: 'soups-recipe',
    category: 'Soups',
    title: 'Velvety Garden Herb Soup',
    shortDescription:
      'A comforting bowl of sweet peas, carrots, and baby potatoes finished with cold-pressed olive oil.',
    image: IMAGES.heroSoupBowl,
    imageAlt: 'White ceramic bowl filled with creamy green garden herb soup and olive oil drizzle',
    imagePosition: 'object-center',
    prepTime: '28 mins',
    calories: '260 kcal',
    servings: '4 servings',
    ingredients: [
      '2 cups organic vegetable broth',
      '1 cup fresh green peas and baby spinach',
      '2 sliced carrots and 4 diced baby potatoes',
      '1 chopped leek, white and light green parts',
      'Fresh thyme sprigs, black pepper & green olive oil',
    ],
    steps: [
      'Sweat the sliced leek gently in 1 tablespoon olive oil until fragrant and translucent.',
      'Add carrots, baby potatoes, and vegetable broth; simmer softly for 16 minutes until vegetables are tender.',
      'Stir in green peas and fresh spinach; partially blend one third of the soup to create a naturally velvety texture.',
      'Ladle into warmed bowls and finish with cracked black pepper, thyme leaves, and a ribbon of raw green olive oil.',
    ],
  },
];

export interface ReviewItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'john-doe',
    quote:
      '“Every dish felt genuinely restorative without ever compromising depth of flavor. The rosemary steak and creamy garden soup turned a quiet weekday dinner into the highlight of our month.”',
    name: 'James Walker',
    role: 'Regular Guest · Culinary Blogger',
    initials: 'JW',
    rating: 5,
  },
  {
    id: 'elena-rostova',
    quote:
      '“You can taste how close the kitchen stays to the morning harvest. The pear and white fish plate is light, crisp, and beautifully composed — the atmosphere invites you to slow down and savor.”',
    name: 'Elena Rostova',
    role: 'Nutritionist & Recipe Author',
    initials: 'ER',
    rating: 5,
  },
  {
    id: 'marcus-chen',
    quote:
      '“Thoughtful pacing, warm unhurried service, and natural wine pairings that actually complement vibrant vegetables. FoodZero sets the bar for modern healthy dining.”',
    name: 'Marcus Chen',
    role: 'Architect · San Francisco',
    initials: 'MC',
    rating: 5,
  },
];

export interface MenuCourseItem {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface MenuCourseData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageSide: 'left' | 'right';
  accentPosition: 'top-right' | 'behind-title' | 'none';
  items: MenuCourseItem[];
}

export const MENU_PAGE_COURSES: MenuCourseData[] = [
  {
    id: 'starters',
    title: 'Starters',
    subtitle: 'Bright seasonal plates crafted to awaken the palate with garden freshness',
    image: IMAGES.menuStarterSalad,
    imageAlt:
      'Heirloom tomato and fresh mozzarella starter salad garnished with basil leaves and golden olive oil',
    imageSide: 'left',
    accentPosition: 'top-right',
    items: [
      {
        id: 'grilled-okra-tomatoes',
        name: 'Grilled Okra and Tomatoes',
        price: 20,
        description:
          'Charred heirloom okra and sweet vine tomatoes finished with flaky sea salt and herb oil.',
      },
      {
        id: 'cucumber-salad-starter',
        name: 'Cucumber Salad',
        price: 12,
        description:
          'Crisp English cucumbers tossed with fresh dill, toasted sesame, and bright rice vinegar.',
      },
      {
        id: 'basil-pancakes',
        name: 'Basil Pancakes',
        price: 12,
        description:
          'Warm savory herb pancakes folded with sweet garden basil and cultured lemon crema.',
      },
    ],
  },
  {
    id: 'mains',
    title: 'Mains',
    subtitle: 'Slow-aged cuts and hearth-roasted plates finished simply with wild herbs',
    image: IMAGES.menuMainsSteak,
    imageAlt:
      'Seared prime ribeye steak topped with herb rosemary butter and charred green asparagus spears',
    imageSide: 'right',
    accentPosition: 'none',
    items: [
      {
        id: 'dry-aged-ribeye',
        name: 'Dry-Aged Bone-In Ribeye',
        price: 48,
        description:
          'Thirty-five-day dry-aged prime cut seared over oak embers with roasted garlic confit.',
      },
      {
        id: 'steak-rosemary-butter',
        name: 'Steak with Rosemary Butter',
        price: 38,
        description:
          'Tender pasture-raised steak basted in charred rosemary butter and served with sea salt.',
      },
      {
        id: 'steak-grilled-zucchini',
        name: 'Steak with Grilled Zucchini',
        price: 36,
        description:
          'Char-grilled striploin accompanied by smoky market zucchini ribbons and lemon thyme jus.',
      },
    ],
  },
  {
    id: 'pastries-drinks',
    title: 'Pastries & Drinks',
    subtitle: 'Cellar pairings, small-batch flights, and golden laminated pastries to linger over',
    image: IMAGES.menuPastriesDrinks,
    imageAlt:
      'Amber craft cocktails over clear ice with dehydrated citrus and rosemary alongside a flaky pastry',
    imageSide: 'left',
    accentPosition: 'behind-title',
    items: [
      {
        id: 'wine-pairing',
        name: 'Wine Pairing',
        price: 158,
        description:
          'Five sommelier-selected estate pours curated to complement each course of your dinner.',
      },
      {
        id: 'natural-wine-pairing',
        name: 'Natural Wine Pairing',
        price: 168,
        description:
          'Low-intervention organic and biodynamic vintages from independent coastal vineyards.',
      },
      {
        id: 'whiskey-flight',
        name: 'Whiskey Flight',
        price: 90,
        description:
          'A guided tasting of three small-batch aged whiskies served with citrus peel and spring ice.',
      },
    ],
  },
];
