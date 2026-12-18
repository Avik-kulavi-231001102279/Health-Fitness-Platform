// LifeSync AI Health & Nutrition Coach Service
// ChatGPT-Grade Conversational Intelligence & Multimodal Vision
// Specializing EXCLUSIVELY in Health, Fitness, Nutrition & Healthy Cooking
// DEFAULT LANGUAGE: English. NATIVE LANGUAGE MIRRORING: Mirrors user's mother tongue.

// ─── 1. Extensive Food Nutrition Database (32 Verified Items) ───
const FOOD_NUTRITION_DB = [
  {
    names: ['chicken breast', 'murgir breast', 'skinless chicken breast', 'grilled chicken breast'],
    serving: '100g (cooked / grilled)',
    calories: 165,
    protein: 31.0,
    fat: 3.6,
    carbs: 0.0,
    fiber: 0.0,
    highlights: 'High in lean protein, low in fat. Excellent for muscle building and satiety.'
  },
  {
    names: ['chicken', 'murgi', 'murgir mangso', 'chicken curry'],
    serving: '100g (cooked / curry)',
    calories: 220,
    protein: 25.0,
    fat: 12.0,
    carbs: 1.0,
    fiber: 0.0,
    highlights: 'Good source of complete protein. Choose skinless or grilled for lower saturated fat.'
  },
  {
    names: ['beef', 'gorur mangso', 'beef curry', 'beef steak'],
    serving: '100g (lean cooked)',
    calories: 250,
    protein: 26.0,
    fat: 15.0,
    carbs: 0.0,
    fiber: 0.0,
    highlights: 'Rich in iron, zinc, and vitamin B12. Moderate portions recommended for heart health.'
  },
  {
    names: ['mutton', 'khasir mangso', 'goat meat', 'lamb'],
    serving: '100g (cooked)',
    calories: 258,
    protein: 25.0,
    fat: 16.5,
    carbs: 0.0,
    fiber: 0.0,
    highlights: 'High in complete protein and essential minerals. High in saturated fat.'
  },
  {
    names: ['egg', 'dim', 'boiled egg', 'dim sheddho', 'dimer sada ongsho'],
    serving: '1 large boiled egg (50g)',
    calories: 78,
    protein: 6.3,
    fat: 5.3,
    carbs: 0.6,
    fiber: 0.0,
    highlights: 'Contains all 9 essential amino acids, choline for brain health, and Vitamin D.'
  },
  {
    names: ['egg white', 'dimer sada', 'egg whites'],
    serving: '1 large egg white (33g)',
    calories: 17,
    protein: 3.6,
    fat: 0.1,
    carbs: 0.2,
    fiber: 0.0,
    highlights: 'Almost pure lean protein with near-zero fat and cholesterol.'
  },
  {
    names: ['fish', 'mach', 'macher jhol', 'rohu', 'katla', 'rui mach'],
    serving: '100g (steamed or light curry)',
    calories: 130,
    protein: 20.0,
    fat: 4.5,
    carbs: 0.0,
    fiber: 0.0,
    highlights: 'Easily digestible protein with healthy omega-3 fatty acids.'
  },
  {
    names: ['salmon', 'salmon fish'],
    serving: '100g (baked / grilled)',
    calories: 206,
    protein: 22.0,
    fat: 12.0,
    carbs: 0.0,
    fiber: 0.0,
    highlights: 'Packed with heart-healthy Omega-3 EPA/DHA fatty acids and B vitamins.'
  },
  {
    names: ['tuna', 'tuna fish', 'canned tuna in water'],
    serving: '100g (drained in water)',
    calories: 116,
    protein: 26.0,
    fat: 1.0,
    carbs: 0.0,
    fiber: 0.0,
    highlights: 'One of the leanest fish proteins available, ideal for fat cutting.'
  },
  {
    names: ['shrimp', 'chingri', 'prawn', 'prawns'],
    serving: '100g (boiled / grilled)',
    calories: 99,
    protein: 24.0,
    fat: 0.3,
    carbs: 0.2,
    fiber: 0.0,
    highlights: 'Very low calorie, high protein seafood rich in selenium and iodine.'
  },
  {
    names: ['rice', 'bhat', 'white rice', 'bhaat', 'chal'],
    serving: '1 cup / 150g (cooked)',
    calories: 195,
    protein: 4.0,
    fat: 0.4,
    carbs: 42.0,
    fiber: 0.6,
    highlights: 'Primary source of easily digestible complex energy carbohydrates.'
  },
  {
    names: ['brown rice', 'lal chal', 'lal bhat'],
    serving: '1 cup / 150g (cooked)',
    calories: 160,
    protein: 3.8,
    fat: 1.2,
    carbs: 34.0,
    fiber: 2.5,
    highlights: 'Whole grain retaining bran and germ; slower glucose absorption than white rice.'
  },
  {
    names: ['roti', 'ruti', 'chapati', 'atta ruti', 'wheat roti'],
    serving: '1 medium roti (35-40g whole wheat)',
    calories: 85,
    protein: 3.1,
    fat: 0.5,
    carbs: 18.0,
    fiber: 2.2,
    highlights: 'Whole wheat fiber helps regulate blood sugar and digestion.'
  },
  {
    names: ['oats', 'oatmeal', 'rolled oats', 'porridge'],
    serving: '1 cup / 40g (dry rolled oats)',
    calories: 154,
    protein: 5.3,
    fat: 2.6,
    carbs: 27.5,
    fiber: 4.1,
    highlights: 'Contains Beta-glucan soluble fiber which lowers LDL cholesterol and sustains energy.'
  },
  {
    names: ['dal', 'daal', 'lentils', 'masoor dal', 'moong dal'],
    serving: '1 bowl / 150g (cooked dal)',
    calories: 170,
    protein: 10.5,
    fat: 2.0,
    carbs: 28.0,
    fiber: 7.0,
    highlights: 'Plant-based protein rich in dietary fiber, folate, potassium, and magnesium.'
  },
  {
    names: ['chickpeas', 'chola', 'chana', 'kabuli chana'],
    serving: '1 bowl / 150g (boiled)',
    calories: 245,
    protein: 13.0,
    fat: 4.0,
    carbs: 40.0,
    fiber: 11.0,
    highlights: 'Superb prebiotic fiber source supporting gut microbiome and sustained satiety.'
  },
  {
    names: ['paneer', 'cottage cheese', 'panir'],
    serving: '100g (fresh)',
    calories: 265,
    protein: 18.0,
    fat: 20.0,
    carbs: 3.5,
    fiber: 0.0,
    highlights: 'Slow-digesting Casein protein and calcium. High fat unless using low-fat milk.'
  },
  {
    names: ['tofu', 'soy paneer'],
    serving: '100g (firm)',
    calories: 83,
    protein: 10.0,
    fat: 5.0,
    carbs: 2.0,
    fiber: 1.0,
    highlights: '100% plant-based complete protein containing all essential amino acids.'
  },
  {
    names: ['milk', 'dudh', 'cow milk', 'goru doodh'],
    serving: '1 glass / 250ml (toned / low-fat)',
    calories: 125,
    protein: 8.0,
    fat: 4.0,
    carbs: 12.0,
    fiber: 0.0,
    highlights: 'High bioavailable calcium, phosphorus, and vitamin B2 for bone density.'
  },
  {
    names: ['yogurt', 'curd', 'doi', 'tok doi', 'greek yogurt'],
    serving: '1 cup / 150g (plain low-fat)',
    calories: 100,
    protein: 8.5,
    fat: 3.0,
    carbs: 9.0,
    fiber: 0.0,
    highlights: 'Live probiotics enhance digestion, reduce bloating, and boost immune health.'
  },
  {
    names: ['banana', 'kola', 'shobri kola'],
    serving: '1 medium banana (118g)',
    calories: 105,
    protein: 1.3,
    fat: 0.3,
    carbs: 27.0,
    fiber: 3.1,
    highlights: 'Rich in potassium and fast carbohydrates, ideal as pre-workout fuel.'
  },
  {
    names: ['apple', 'apel', 'seb'],
    serving: '1 medium apple (182g)',
    calories: 95,
    protein: 0.5,
    fat: 0.3,
    carbs: 25.0,
    fiber: 4.4,
    highlights: 'Packed with Pectin fiber and antioxidant polyphenols.'
  },
  {
    names: ['khichuri', 'khichdi', 'dal bhat khichuri'],
    serving: '1 plate / 250g (standard home-cooked)',
    calories: 320,
    protein: 11.5,
    fat: 6.0,
    carbs: 55.0,
    fiber: 6.5,
    highlights: 'Complete protein blend of rice and lentils (grain-pulse amino acid balance).'
  },
  {
    names: ['biryani', 'chicken biryani'],
    serving: '1 plate / 300g',
    calories: 550,
    protein: 26.0,
    fat: 20.0,
    carbs: 65.0,
    fiber: 3.0,
    highlights: 'High calorie & carb meal. Opt for grilled meat or portion control when on a fat-loss diet.'
  },
  {
    names: ['potato', 'alu', 'boiled potato'],
    serving: '1 medium potato (150g boiled)',
    calories: 130,
    protein: 3.0,
    fat: 0.2,
    carbs: 30.0,
    fiber: 2.4,
    highlights: 'Highest satiety index of any carbohydrate source. Great for post-workout glycogen replenishment.'
  },
  {
    names: ['sweet potato', 'misti alu'],
    serving: '1 medium (130g baked/boiled)',
    calories: 112,
    protein: 2.0,
    fat: 0.1,
    carbs: 26.0,
    fiber: 3.9,
    highlights: 'Exceptional beta-carotene (vitamin A) and low glycemic index.'
  },
  {
    names: ['peanut butter', 'chinabadam butter'],
    serving: '2 tablespoons (32g)',
    calories: 188,
    protein: 8.0,
    fat: 16.0,
    carbs: 7.0,
    fiber: 2.0,
    highlights: 'Dense in monounsaturated healthy fats, vitamin E, and magnesium.'
  },
  {
    names: ['almonds', 'badam', 'kathbadam'],
    serving: '1 handful (28g / ~23 nuts)',
    calories: 164,
    protein: 6.0,
    fat: 14.0,
    carbs: 6.0,
    fiber: 3.5,
    highlights: 'Superfood for brain and heart health. High in antioxidants and vitamin E.'
  },
  {
    names: ['spinach', 'palong shak', 'palak'],
    serving: '1 cup / 100g (cooked)',
    calories: 23,
    protein: 3.0,
    fat: 0.3,
    carbs: 3.8,
    fiber: 2.4,
    highlights: 'Very low calorie, packed with iron, nitrates for blood flow, and vitamin K.'
  },
  {
    names: ['cucumber', 'shosa', 'khira'],
    serving: '1 medium cucumber (200g)',
    calories: 30,
    protein: 1.3,
    fat: 0.2,
    carbs: 7.2,
    fiber: 1.0,
    highlights: '96% water content, highly hydrating, and near zero calories.'
  },
  {
    names: ['whey protein', 'protein shake', 'whey'],
    serving: '1 scoop (30g powder in water)',
    calories: 120,
    protein: 24.0,
    fat: 1.5,
    carbs: 2.0,
    fiber: 0.5,
    highlights: 'Fastest-absorbing complete protein with high Leucine content for muscle protein synthesis.'
  },
  {
    names: ['chia seeds', 'chia seed'],
    serving: '2 tablespoons (28g)',
    calories: 138,
    protein: 4.7,
    fat: 8.7,
    carbs: 12.0,
    fiber: 9.8,
    highlights: 'Supreme plant omega-3 (ALA) and soluble mucilage fiber for healthy digestion.'
  },
  {
    names: ['olive oil', 'extra virgin olive oil'],
    serving: '1 tablespoon (14g)',
    calories: 119,
    protein: 0.0,
    fat: 13.5,
    carbs: 0.0,
    fiber: 0.0,
    highlights: 'Rich in Oleic acid and polyphenols that combat systemic inflammation and support heart health.'
  }
];

// ─── 2. Extensive Healthy Cooking & Recipe Database ───
const HEALTHY_RECIPES_DB = [
  {
    keywords: ['chicken', 'murgi', 'murgir', 'chicken breast', 'chicken curry'],
    title: 'Healthy High-Protein Grilled / Pan-Seared Chicken Breast',
    bengaliTitle: 'স্বাস্থ্যকর হাই-প্রোটিন চিকেন ব্রেস্ট রান্নার সহজ পদ্ধতি',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: '1-2 persons',
    prepTimeBn: '১০ মিনিট',
    cookTimeBn: '১৫ মিনিট',
    servingsBn: '১-২ জন',
    ingredientsEn: [
      'Chicken breast: 200g (cut into fillets or cubes)',
      'Minced garlic & ginger paste: 1 tsp',
      'Crushed black pepper: 1/2 tsp',
      'Fresh lemon juice: 1 tbsp',
      'Olive oil or mustard oil: 1 tsp (minimal)',
      'Salt and pinch of turmeric/cumin: to taste'
    ],
    stepsEn: [
      '1. Preparation: Rinse chicken breast and pat completely dry with paper towels. Lightly score with a fork to let spices penetrate.',
      '2. Marinade: Coat chicken with lemon juice, ginger-garlic paste, crushed black pepper, a pinch of salt, and 1/2 tsp oil. Marinate for 10-15 minutes.',
      '3. Preheat Pan: Heat a non-stick skillet or grill pan over medium flame with 1/2 tsp olive oil.',
      '4. Sear/Cook: Place chicken into the hot pan. Cook for 5-6 minutes on each side until golden outside and juicy tender inside. Avoid overcooking.',
      '5. Serve: Remove from pan and serve immediately alongside fresh cucumbers, steamed broccoli, and a green salad.'
    ],
    macrosEn: {
      calories: '260 kcal (per 200g)',
      protein: '52g',
      fat: '5.5g',
      carbs: '1.5g'
    },
    proTipEn: 'Never overcook chicken breast on high heat or it turns dry and tough. Medium heat with a lid locks in moisture and tenderness.',
    ingredientsBn: [
      'চিকেন ব্রেস্ট: ২০০ গ্রাম (টুকরো করা বা পাতলা ফিলে)',
      'রসুন বাটা ও আদা বাটা: ১ চা চামচ',
      'গোলমরিচ গুঁড়ো: ১/২ চা চামচ',
      'লেবুর রস: ১ টেবিল চামচ',
      'অলিভ অয়েল বা সরিষার তেল: ১ চা চামচ (খুব সামান্য)',
      'লবণ ও সামান্য হলুদ/জিরার গুঁড়া: স্বাদমতো'
    ],
    stepsBn: [
      '১. প্রস্তুতকরণ: চিকেন ব্রেস্ট ভালো করে ধুয়ে অতিরিক্ত পানি মুছে নিন। কাঁটা চামচ দিয়ে একটু ফুঁড়ে দিন যাতে মসলা ভেতরে ঢোকে।',
      '২. ম্যারিনেশন: লেবুর রস, আদা-রসুন বাটা, গোলমরিচ গুঁড়ো, সামান্য লবণ ও ১/২ চা চামচ তেল দিয়ে চিকেন ১০-১৫ মিনিট ম্যারিনেট করে রাখুন।',
      '৩. প্যান গরম করা: নন-স্টিক ফ্রাইপ্যানে মাত্র ১/২ চা চামচ তেল ব্রাশ করে মাঝারি আঁচে গরম করুন।',
      '৪. ভাজা/গ্রিল: চিকেনের টুকরোগুলো প্যানে দিন। মাঝারি আঁচে প্রতি পাশে ৫-৬ মিনিট করে রান্না করুন, যাতে বাইরে হালকা সোনালী এবং ভেতরে নরম ও জুসি থাকে। অতিরিক্ত ভাজবেন না যাতে মাংস শুকিয়ে না যায়।',
      '৫. পরিবেশন: নামিয়ে শসা, লেটুস বা সেদ্ধ ব্রকলি ও সালাদের সাথে গরম গরম পরিবেশন করুন।'
    ],
    macrosBn: {
      calories: '২৬০ kcal (প্রতি ২০০ গ্রাম)',
      protein: '৫২ গ্রাম',
      fat: '৫.৫ গ্রাম',
      carbs: '১.৫ গ্রাম'
    },
    proTipBn: 'চিকেন ব্রেস্ট কখনো বেশি আঁচে দীর্ঘক্ষণ রান্না করবেন না, তাহলে শক্ত হয়ে যাবে। হালকা আঁচে ঢাকনা দিয়ে রান্না করলে জুসি থাকবে।'
  },
  {
    keywords: ['khichuri', 'khichdi', 'dim khichuri', 'oats khichuri', 'খিচুড়ি'],
    title: 'High-Protein Oats & Egg Healthy Khichuri',
    bengaliTitle: 'হাই-প্রোটিন ওটস ও ডিমের স্বাস্থ্যকর ডায়েট খিচুড়ি',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: '1 person',
    prepTimeBn: '১০ মিনিট',
    cookTimeBn: '১৫ মিনিট',
    servingsBn: '১ জন',
    ingredientsEn: [
      'Rolled oats: 50g (1/2 cup)',
      'Moong or masoor dal: 30g (soaked for 15 mins)',
      'Egg: 1 whole egg or 2 egg whites',
      'Chopped mixed vegetables (carrots, peas, beans, tomatoes): 1/2 cup',
      'Green chili, minced ginger, and chopped onion: as desired',
      'Mustard oil or pure ghee: 1 tsp',
      'Turmeric, cumin powder, and salt: to taste'
    ],
    stepsEn: [
      '1. Heat 1 tsp mustard oil or ghee in a pan. Sauté chopped onion, green chili, and minced ginger for 1-2 minutes.',
      '2. Add chopped vegetables along with turmeric, cumin powder, and salt. Sauté for 2 minutes.',
      '3. Add soaked lentils and rolled oats, then pour in 1 cup of hot water. Cover and simmer over medium heat for 8-10 minutes until tender.',
      '4. Meanwhile, prepare a poached egg or sliced boiled egg.',
      '5. Once the khichuri is thick and creamy, take off the heat, top with the egg and fresh coriander, and enjoy warm.'
    ],
    macrosEn: {
      calories: '340 kcal',
      protein: '20g',
      fat: '7g',
      carbs: '48g'
    },
    proTipEn: 'Combining oats with lentils provides complete essential amino acids while the soluble fiber keeps you satiated for hours.',
    ingredientsBn: [
      'রোল্ড ওটস: ৫০ গ্রাম (১/২ কাপ)',
      'মুগ ডাল বা মসুর ডাল: ৩০ গ্রাম (পানিতে ভেজানো)',
      'ডিম: ১টি আস্ত অথবা ২টি ডিমের সাদা অংশ',
      'সবজি (গাজর, মটরশুটি, পেঁপে বা টমেটো): ১/২ কাপ কুচানো',
      'কাঁচামরিচ, আদা কুচি ও পেঁয়াজ কুচি: পরিমাণমতো',
      'সরিষার তেল বা ঘি: ১ চা চামচ',
      'হলুদ, জিরা গুঁড়ো ও লবণ: স্বাদমতো'
    ],
    stepsBn: [
      '১. প্যানে ১ চা চামচ তেল গরম করে পেঁয়াজ, কাঁচামরিচ ও সামান্য আদা কুচি দিয়ে হালকা ভাজুন।',
      '২. এবার কুচানো সবজিগুলো দিয়ে হলুদ, জিরা গুঁড়ো ও লবণ সহ ২ মিনিট সাঁতলে নিন।',
      '৩. ভেজানো ডাল এবং ওটস যোগ করে ১ কাপ গরম পানি দিন। ঢাকনা দিয়ে মাঝারি আঁচে ৮-১০ মিনিট ফুটতে দিন যতক্ষণ না ডাল ও ওটস নরম হয়।',
      '৪. অন্যপাশে ডিম পোচ অথবা সেদ্ধ ডিম কেটে তৈরি রাখুন।',
      '৫. খিচুড়ি ঘন হয়ে এলে নামিয়ে উপরে ডিম এবং তাজা ধনেপাতা কুচি দিয়ে গরম গরম পরিবেশন করুন।'
    ],
    macrosBn: {
      calories: '৩৪০ kcal',
      protein: '২০ গ্রাম',
      fat: '৭ গ্রাম',
      carbs: '৪৮ গ্রাম'
    },
    proTipBn: 'ডালের পরিমাণ বাড়িয়ে এবং ওটসের জটিল ফাইবার ব্যবহার করায় এই খিচুড়ি দীর্ঘক্ষণ পেট ভরা রাখে এবং রক্তে শর্করার মাত্রা নিয়ন্ত্রণে রাখে।'
  },
  {
    keywords: ['egg', 'dim', 'egg curry', 'boiled egg', 'dim ranna', 'ডিম'],
    title: 'Low-Oil High-Protein Boiled Egg Salad & Curry',
    bengaliTitle: 'তেলহীন পুষ্টিকর ডিম সেদ্ধ সালাদ ও ডিম ভুনা পদ্ধতি',
    prepTime: '5 mins',
    cookTime: '10 mins',
    servings: '1 person',
    prepTimeBn: '৫ মিনিট',
    cookTimeBn: '১০ মিনিট',
    servingsBn: '১ জন',
    ingredientsEn: [
      'Eggs: 2 (hard boiled)',
      'Diced cucumber & tomatoes: 1 cup',
      'Chopped onion & green chili: 1 tbsp',
      'Fresh lemon juice: 1 tbsp',
      'Black salt or sea salt & black pepper: 1/2 tsp',
      'Fresh coriander: 1 tbsp'
    ],
    stepsEn: [
      '1. Boil eggs in boiling water for 8-10 minutes, cool in ice water, peel, and cut into quarters.',
      '2. In a bowl, toss diced cucumber, tomatoes, onion, and slit green chili.',
      '3. Whisk together fresh lemon juice, black salt, and freshly ground black pepper for dressing.',
      '4. Gently combine sliced eggs with the salad, drizzle dressing, garnish with chopped coriander, and serve.'
    ],
    macrosEn: {
      calories: '195 kcal (2 eggs + salad)',
      protein: '14g',
      fat: '11g',
      carbs: '8g'
    },
    proTipEn: 'Egg yolk provides essential choline and vitamin D, while egg whites deliver 100% pure lean protein.',
    ingredientsBn: [
      'ডিম: ২টি (সেদ্ধ করা)',
      'শসা ও টমেটো কুচি: ১ কাপ',
      'পেঁয়াজ কুচি ও কাঁচামরিচ: ১ টেবিল চামচ',
      'লেবুর রস: ১ টেবিল চামচ',
      'বিট লবণ ও চাট মসলা / গোলমরিচ গুঁড়ো: ১/২ চা চামচ',
      'ধনেপাতা কুচি: ১ টেবিল চামচ'
    ],
    stepsBn: [
      '১. ডিম দুটি ফুটন্ত পানিতে ৮-১০ মিনিট সেদ্ধ করে খোসা ছাড়িয়ে নিন এবং চার টুকরো করে কাটুন।',
      '২. একটি বাটিতে শসা, টমেটো, পেঁয়াজ ও কাঁচামরিচ কুচি নিন।',
      '৩. লেবুর রস, বিট লবণ এবং গোলমরিচ গুঁড়ো দিয়ে ভালো করে মিশিয়ে নিন।',
      '৪. কাটা ডিমের টুকরোগুলো সালাদের সাথে আলতো করে মিশিয়ে উপরে ধনেপাতা ছড়িয়ে পরিবেশন করুন।'
    ],
    macrosBn: {
      calories: '১৯৫ kcal (২টি ডিম + সালাদ)',
      protein: '১৪ গ্রাম',
      fat: '১১ গ্রাম',
      carbs: '৮ গ্রাম'
    },
    proTipBn: 'ডিমের কুসুমে থাকে স্বাস্থ্যকর কোলিন ও ভিটামিন ডি, আর ডিমের সাদা অংশ সম্পূর্ণ চর্বিহীন প্রোটিন।'
  },
  {
    keywords: ['dal', 'daal', 'masoor dal', 'moong dal', 'ডাল'],
    title: 'Nutritious High-Protein Tadka Dal',
    bengaliTitle: 'স্বাস্থ্যকর প্রোটিন সমৃদ্ধ মসুর ও মুগ ডাল রান্নার পদ্ধতি',
    prepTime: '10 mins',
    cookTime: '20 mins',
    servings: '2 persons',
    prepTimeBn: '১০ মিনিট',
    cookTimeBn: '২০ মিনিট',
    servingsBn: '২ জন',
    ingredientsEn: [
      'Masoor dal & Moong dal: 100g (mixed 50:50)',
      'Garlic cloves: 4-5 cloves (finely sliced)',
      'Tomato: 1 medium (chopped)',
      'Green chilies: 3-4 (slit)',
      'Mustard oil or pure ghee: 1 tsp',
      'Turmeric powder, whole cumin seeds, and salt: to taste',
      'Water: 3 cups'
    ],
    stepsEn: [
      '1. Wash lentils thoroughly. In a pot, boil with 3 cups of water, turmeric, slit chilies, and salt until soft and dissolved.',
      '2. Lightly whisk with a dal churner or spoon until smooth.',
      '3. In a separate small pan, heat 1 tsp oil or ghee. Add whole cumin seeds and sliced garlic; sauté until golden brown, then add chopped tomatoes.',
      '4. Pour this fragrant tempering into the simmering dal, garnish with fresh coriander, and simmer for another 2 minutes before serving.'
    ],
    macrosEn: {
      calories: '180 kcal (per bowl)',
      protein: '13g',
      fat: '2.5g',
      carbs: '27g'
    },
    proTipEn: 'Lentils paired with brown rice or oats provide a complete amino acid profile for muscle recovery.',
    ingredientsBn: [
      'মসুর ডাল ও মুগ ডাল: ১০০ গ্রাম (সমান ভাগে মেশানো)',
      'রসুন কুচি: ৪-৫ কোয়া',
      'টমেটো কুচি: ১টি',
      'কাঁচামরিচ: ৩-৪টি',
      'সরিষার তেল বা ঘি: ১ চা চামচ',
      'হলুদ গুঁড়ো, জিরা ও লবণ: স্বাদমতো',
      'পানি: ৩ কাপ'
    ],
    stepsBn: [
      '১. ডাল ভালো করে ধুয়ে ৩ কাপ পানিতে হলুদ, কাঁচামরিচ ও সামান্য লবণ দিয়ে সেদ্ধ বসিয়ে দিন। ডাল গলে যাওয়া পর্যন্ত ফোটান।',
      '২. ডাল ডালঘুটনি দিয়ে একটু ঘুটে দিন যাতে মসৃণ হয়।',
      '৩. একটি ছোট কড়াইতে ১ চা চামচ তেল বা খাঁটি ঘি গরম করুন। রসুন কুচি ও গোটা জিরা দিন। রসুন হালকা বাদামি হলে টমেটো কুচি দিন।',
      '৪. এবার এই সুগন্ধি ফোড়নটি সেদ্ধ ডালের মধ্যে ঢেলে দিন এবং ধনেপাতা কুচি দিয়ে আরও ২ মিনিট ফুটিয়ে নামিয়ে নিন।'
    ],
    macrosBn: {
      calories: '১৮০ kcal (প্রতি বাটি)',
      protein: '১৩ গ্রাম',
      fat: '২.৫ গ্রাম',
      carbs: '২৭ গ্রাম'
    },
    proTipBn: 'ডাল ও ভাতের মিশ্রণে দেহের প্রয়োজনীয় সব ধরণের এসেনশিয়াল অ্যামিনো এসিড পাওয়া যায়।'
  },
  {
    keywords: ['fish', 'mach', 'mach ranna', 'rohu', 'salmon', 'মাছ'],
    title: 'Light & Healthy Bengali Steamed / Low-Oil Fish Curry',
    bengaliTitle: 'স্বাস্থ্যসম্মত তেলহীন রুই বা যে কোনো মাছের পাতলা ঝোল',
    prepTime: '10 mins',
    cookTime: '15 mins',
    servings: '2 persons',
    prepTimeBn: '১০ মিনিট',
    cookTimeBn: '১৫ মিনিট',
    servingsBn: '২ জন',
    ingredientsEn: [
      'Rohu, Katla or Salmon fish: 250g (2-3 fillets/pieces)',
      'Papaya, ridge gourd, or green plantain: 1 cup (sliced lengthwise)',
      'Cumin paste or powder: 1 tsp',
      'Turmeric powder & green chilies: to taste',
      'Mustard oil: 1 tsp',
      'Nigella seeds (kalonji): 1/4 tsp and salt to taste'
    ],
    stepsEn: [
      '1. Rub fish pieces with a pinch of turmeric and salt. Optionally pan-sear in 1/2 tsp oil for 1 minute on each side.',
      '2. In a saucepan, heat 1 tsp mustard oil, add nigella seeds (kalonji) and slit green chilies.',
      '3. Add sliced vegetables with turmeric and cumin, and sauté for 2 minutes.',
      '4. Pour 1.5 cups of warm water. Once boiling and vegetables are tender, lower the fish pieces into the broth.',
      '5. Simmer over medium heat for 5-7 minutes. Serve hot with steamed rice.'
    ],
    macrosEn: {
      calories: '190 kcal (per serving)',
      protein: '22g',
      fat: '4g',
      carbs: '5g'
    },
    proTipEn: 'A light fish broth with raw papaya is easily digestible, soothing for the gut, and ideal for healthy fat loss.',
    ingredientsBn: [
      'রুই বা যেকোনো তাজা মাছ: ২৫০ গ্রাম (২-৩ টুকরো)',
      'পেঁপে, কাঁচকলা বা ঝিঙে: ১ কাপ লম্বা করে কাটা',
      'জিরা বাটা বা গুঁড়ো: ১ চা চামচ',
      'হলুদ গুঁড়ো ও কাঁচামরিচ ফালি: স্বাদমতো',
      'সরিষার তেল: ১ চা চামচ',
      'কালোজিরা ফোড়ন: ১/৪ চা চামচ ও লবণ'
    ],
    stepsBn: [
      '১. মাছে সামান্য লবণ ও হলুদ মাখিয়ে রাখুন। চাইলে না ভেজে বা ননস্টিক প্যানে সামান্য তেলে হালকা এপিঠ-ওপিঠ ভেজে নিতে পারেন।',
      '২. প্যানে ১ চা চামচ তেল দিয়ে কালোজিরা ও কাঁচামরিচ ফোড়ন দিন।',
      '৩. কেটে রাখা পেঁপে বা সবজিগুলো দিয়ে হলুদ ও জিরা বাটা সহ ২ মিনিট কষিয়ে নিন।',
      '৪. এবার দেড় কাপ গরম পানি দিন। সবজি সেদ্ধ হয়ে এলে মাছের টুকরোগুলো ঝোলে ছেড়ে দিন।',
      '৫. মাঝারি আঁচে ৫-৭ মিনিট ফুটিয়ে নামিয়ে নিন।'
    ],
    macrosBn: {
      calories: '১৯০ kcal (প্রতি পরিবেশন)',
      protein: '২২ গ্রাম',
      fat: '৪ গ্রাম',
      carbs: '৫ গ্রাম'
    },
    proTipBn: 'মাছের পাতলা ঝোল পেটের জন্য দারুণ উপকারী এবং ওজন নিয়ন্ত্রণে সাহায্য করে।'
  },
  {
    keywords: ['oats', 'porridge', 'oatmeal', 'ওটস'],
    title: 'Quick Protein & Fruit Rolled Oats Bowl',
    bengaliTitle: 'স্বাস্থ্যকর ওটস ও দুধের প্রাতঃরাশ তৈরির নিয়ম',
    prepTime: '3 mins',
    cookTime: '5 mins',
    servings: '1 person',
    prepTimeBn: '৩ মিনিট',
    cookTimeBn: '৫ মিনিট',
    servingsBn: '১ জন',
    ingredientsEn: [
      'Rolled oats: 40-50g',
      'Toned milk or unsweetened almond milk: 200ml',
      'Sliced banana or apple: 1/2 cup',
      'Almonds & chia seeds: 1 tsp',
      'Honey: 1 tsp (optional)'
    ],
    stepsEn: [
      '1. Combine oats and milk in a small saucepan over medium heat.',
      '2. Stir gently for 3-4 minutes until thick, smooth, and warm.',
      '3. Pour into a bowl.',
      '4. Top with sliced banana or apple, chopped almonds, and chia seeds. Drizzle optional honey and serve.'
    ],
    macrosEn: {
      calories: '310 kcal',
      protein: '12g',
      fat: '6g',
      carbs: '52g'
    },
    proTipEn: 'Omega-3 fatty acids in chia seeds and beta-glucan in oats provide steady, long-lasting morning energy.',
    ingredientsBn: [
      'রোল্ড ওটস: ৪০-৫০ গ্রাম',
      'টোনড দুধ বা বাদাম দুধ: ২০০ মিলি',
      'কলা বা আপেল টুকরো: ১/২ কাপ',
      'কাঠবাদাম ও চিয়া সিডস: ১ চা চামচ',
      'মধু: ১ চা চামচ (ঐচ্ছিক)'
    ],
    stepsBn: [
      '১. একটি সসপ্যানে দুধ ও ওটস একসাথে মিশিয়ে মাঝারি আঁচে চুলায় বসান।',
      '২. হালকা নেড়ে ৩-৪ মিনিট রান্না করুন যতক্ষণ না ওটস ঘন ও নরম হয়ে আসে।',
      '৩. চুলা থেকে নামিয়ে একটি বাটিতে ঢালুন।',
      '৪. উপরে কাটা কলা, আপেল টুকরো, কাঠবাদাম এবং চিয়া সিড ছড়িয়ে উপভোগ করুন।'
    ],
    macrosBn: {
      calories: '৩১০ kcal',
      protein: '১২ গ্রাম',
      fat: '৬ গ্রাম',
      carbs: '৫২ গ্রাম'
    },
    proTipBn: 'চিয়া সিডসে থাকা ওমেগা-৩ এবং ওটসের বিটা-গ্লুকান সারাদিন দীর্ঘস্থায়ী কর্মক্ষমতা বজায় রাখতে সাহায্য করে।'
  }
];

// ─── 3. Health & Fitness Scope Verifier + Language Detection ───
const HEALTH_TOPIC_REGEX = /\b(health|fitness|workout|exercise|gym|training|muscle|biam|bayam|ব্যায়াম|food|khabar|খাবার|diet|eat|meal|nutrition|protein|proteins|fat|fats|carb|carbs|carbohydrate|carbohydrates|calorie|calories|cal|fiber|পুষ্টি|প্রোটিন|ফ্যাট|ক্যালোরি|ranna|recipe|recipes|cook|cooking|process|রান্না|রেসিপি|পদ্ধতি|প্রণালী|খিচুড়ি|ডাল|ভাত|মাংস|মাছ|ডিম|chicken|egg|eggs|dim|fish|mach|rice|roti|ruti|oats|dal|paneer|tofu|milk|dudh|water|pani|পানি|hydrat|sleep|rest|ghum|ঘুম|tired|recovery|weight|lose|gain|fat loss|bmi|tdee|bmr|habit|routine|breakfast|lunch|dinner|snack|নাস্তা|দুধ|কলা|ফল|সবজি|sheddho)\b/i;

const GREETING_REGEX = /^(hi|hello|hey|halo|kemon acho|kemon achen|কেমন আছো|কেমন আছেন|নমস্কার|সালাম|আসসালামু আলাইকুম|হ্যালো|assalamu alaikum|salam|namaste|namaskar|shuvo sokal|shuvo ratri|who are you|tumi ke|help me|apni ke)\b/i;

// Language detection: returns 'bn' for Bengali / Banglish, 'en' for English (default)
function detectLanguage(text) {
  if (!text) return 'en';
  // 1. Bengali Unicode range: \u0980-\u09FF
  const bengaliChars = (text.match(/[\u0980-\u09FF]/g) || []).length;
  const nonSpaceLength = text.replace(/\s/g, '').length;
  if (nonSpaceLength > 0 && bengaliChars / nonSpaceLength > 0.15) return 'bn';

  // 2. Banglish (Romanized Bengali keywords)
  const banglishRegex = /\b(kemon|achen|acho|amr|amar|amake|khabar|ranna|bhalo|kichu|bolun|bolo|kivabe|korbo|korar|lagbe|jante|chai|bayam|sheddho|dorkar|poriman|koto|khabo|shonao|gaan|ekta|tumi|apni|sob|somoi|daba|jigas|ono|habar|saitai|acha|jeno|bujhte|parchi|assalamu|alaikum|salam|namaste|namaskar|dhonnobad|shuvo)\b/i;
  if (banglishRegex.test(text)) return 'bn';

  return 'en';
}

function isHealthRelated(text) {
  if (!text) return false;
  return HEALTH_TOPIC_REGEX.test(text);
}

function isGreeting(text) {
  if (!text) return false;
  return GREETING_REGEX.test(text.trim());
}

// ─── 4. Lookup Nutrition for Food Names ───
function findFoodNutrition(query) {
  const q = query.toLowerCase();
  let bestMatch = null;
  let maxLen = 0;
  for (const item of FOOD_NUTRITION_DB) {
    for (const name of item.names) {
      if (q.includes(name) && name.length > maxLen) {
        bestMatch = item;
        maxLen = name.length;
      }
    }
  }
  return bestMatch;
}

// ─── 5. Lookup Recipes for Cooking Queries ───
function findRecipe(query) {
  const q = query.toLowerCase();
  for (const recipe of HEALTHY_RECIPES_DB) {
    if (recipe.keywords.some(k => q.includes(k))) {
      return recipe;
    }
  }
  return null;
}

// ─── 6. Format Nutrition Breakdown Reply ───
function formatNutritionReply(foodItem, query) {
  const lang = detectLanguage(query);

  if (lang === 'bn') {
    return `### 🥗 পুষ্টিমান বিশ্লেষণ (Nutritional Breakdown)

**খাবারের নাম:** ${foodItem.names[0].toUpperCase()}
**পরিমাণ (Serving Size):** ${foodItem.serving}

| পুষ্টি উপাদান | পরিমাণ |
| :--- | :--- |
| **🔥 ক্যালোরি (Calories)** | **${foodItem.calories} kcal** |
| **💪 প্রোটিন (Protein)** | **${foodItem.protein} g** |
| **🥑 ফ্যাট (Total Fat)** | **${foodItem.fat} g** |
| **🌾 কার্বোহাইড্রেট (Carbs)** | **${foodItem.carbs} g** |
| **🌱 ফাইবার (Fiber)** | **${foodItem.fiber} g** |

---

**স্বাস্থ্য উপকারিতা:** ${foodItem.highlights}

*💡 টিপস:* রান্নার সহজ পদ্ধতি বা অন্যান্য পুষ্টি তথ্য জানতে আমাকে জিজ্ঞেস করুন!`;
  }

  return `### 🥗 Nutritional Breakdown

**Food:** ${foodItem.names[0].toUpperCase()}
**Serving Size:** ${foodItem.serving}

| Nutrient | Amount |
| :--- | :--- |
| **🔥 Calories** | **${foodItem.calories} kcal** |
| **💪 Protein** | **${foodItem.protein} g** |
| **🥑 Total Fat** | **${foodItem.fat} g** |
| **🌾 Carbohydrates** | **${foodItem.carbs} g** |
| **🌱 Dietary Fiber** | **${foodItem.fiber} g** |

---

**Health Benefits:** ${foodItem.highlights}

*💡 Tip:* Ask me for a healthy cooking recipe or more nutrition details for any food!`;
}

// ─── 7. Format Recipe & Cooking Process Reply ───
function formatRecipeReply(recipe, lang = 'en') {
  if (lang === 'bn') {
    const ingredientsList = (recipe.ingredientsBn || recipe.ingredients).map(i => `• ${i}`).join('\n');
    const stepsList = (recipe.stepsBn || recipe.steps).join('\n\n');

    return `### 🍳 ${recipe.bengaliTitle || recipe.title} (${recipe.title})

⏱️ **প্রস্তুতি ও রান্নার সময়:** প্রস্তুতি: ${recipe.prepTimeBn || recipe.prepTime} | রান্না: ${recipe.cookTimeBn || recipe.cookTime} | পরিবেশন: ${recipe.servingsBn || recipe.servings}

---

#### 🛒 প্রয়োজনীয় উপকরণ:
${ingredientsList}

---

#### 👨‍🍳 স্বাস্থ্যসম্মত রান্নার প্রণালী ও ধাপসমূহ:
${stepsList}

---

#### 📊 প্রতি পরিবেশনে পুষ্টিমান (Nutritional Value per serving):
• **ক্যালোরি:** ${recipe.macrosBn?.calories || recipe.macros.calories}
• **প্রোটিন:** ${recipe.macrosBn?.protein || recipe.macros.protein}
• **ফ্যাট:** ${recipe.macrosBn?.fat || recipe.macros.fat}
• **কার্বোহাইড্রেট:** ${recipe.macrosBn?.carbs || recipe.macros.carbs}

---

**💡 স্বাস্থ্য পরামর্শ (Health Tip):**
${recipe.proTipBn || recipe.proTip}`;
  }

  const ingredientsList = (recipe.ingredientsEn || recipe.ingredients).map(i => `• ${i}`).join('\n');
  const stepsList = (recipe.stepsEn || recipe.steps).join('\n\n');
  const macros = recipe.macrosEn || recipe.macros;

  return `### 🍳 ${recipe.title}

⏱️ **Prep Time:** ${recipe.prepTime} | **Cook Time:** ${recipe.cookTime} | **Serves:** ${recipe.servings}

---

#### 🛒 Ingredients:
${ingredientsList}

---

#### 👨‍🍳 Step-by-Step Healthy Cooking Process:
${stepsList}

---

#### 📊 Nutrition Per Serving:
• **Calories:** ${macros.calories}
• **Protein:** ${macros.protein}
• **Fat:** ${macros.fat}
• **Carbohydrates:** ${macros.carbs}

---

**💡 Pro Health Tip:**
${recipe.proTipEn || recipe.proTip}`;
}

// ─── 8. Deterministic Fallback Engine ───
function generateDeterministicResponse(query, userContext, image) {
  const q = (query || '').toLowerCase().trim();
  const { goal, calories, water, activity, diet, sleepTarget } = userContext;
  const lang = detectLanguage(query || '');

  // Rule A: Strictly reject off-topic or non-health questions
  const healthRelated = isHealthRelated(q);
  const greeting = isGreeting(q);

  if (!healthRelated && !greeting && !image) {
    if (lang === 'bn') {
      return {
        reply: `🚫 **বিষয়বহির্ভূত অনুরোধ (Out of Scope)**\n\nআমি শুধুমাত্র **স্বাস্থ্য, ফিটনেস, পুষ্টি, ডায়েট এবং স্বাস্থ্যসম্মত রান্নার রেসিপি** সম্পর্কিত বিষয়ে সহায়তা করতে পারি।\n\nঅনুগ্রহ করে স্বাস্থ্য, ব্যায়াম, খাদ্যাভ্যাস বা কোনো খাবারের পুষ্টিমান সম্পর্কিত প্রশ্ন করুন!`,
        isAIGenerated: false,
        mode: 'deterministic-guardrail',
        statusMessage: 'Enforced LifeSync Health & Nutrition Scope Boundary.'
      };
    }
    return {
      reply: `🚫 **Out of Scope**\n\nI can only assist with topics related to **Health, Fitness, Nutrition, Diet, and Healthy Cooking**.\n\nI'm not able to answer questions outside these areas. Please feel free to ask about workouts, meal plans, food nutrition, healthy recipes, or any health-related topic!`,
      isAIGenerated: false,
      mode: 'deterministic-guardrail',
      statusMessage: 'Enforced LifeSync Health & Nutrition Scope Boundary.'
    };
  }

  // Rule B: If image was provided without Gemini key
  if (image) {
    if (lang === 'bn') {
      return {
        reply: `📸 **খাবারের ছবি গ্রহণ করা হয়েছে (Image Received)!**\n\nসরাসরি ফটো স্ক্যান করে প্রোটিন ও ক্যালোরি স্বয়ংক্রিয়ভাবে জানার জন্য লাইভ **Google Gemini Vision AI** প্রয়োজন। ব্যাকএন্ড \`.env\` ফাইলে \`GEMINI_API_KEY\` যুক্ত করলে স্বয়ংক্রিয় ফটো স্ক্যানিং চালু হবে।\n\n👉 **বিকল্প উপায়:** আপনার খাবারের নাম লিখুন (যেমন: *"২০০ গ্রাম চিকেন ব্রেস্ট"*, *"২টি ডিম সেদ্ধ"*, বা *"১ বাটি ওটস"*), আমি এখনই বিস্তারিত পুষ্টিমান জানিয়ে দিচ্ছি!`,
        isAIGenerated: false,
        mode: 'deterministic-image-notice',
        statusMessage: 'Visual image analysis requires GEMINI_API_KEY in backend .env'
      };
    }
    return {
      reply: `📸 **Food Photo Received!**\n\nTo automatically scan photos and identify nutrition (protein, fat, calories), a live **Google Gemini Vision AI** key is required. Add \`GEMINI_API_KEY\` to your backend \`.env\` file to enable photo scanning.\n\n👉 **Alternative:** Type the name of the food in your photo (e.g., *"200g grilled chicken"*, *"2 boiled eggs"*, or *"1 bowl oats"*) and I'll instantly calculate the nutrition breakdown!`,
      isAIGenerated: false,
      mode: 'deterministic-image-notice',
      statusMessage: 'Visual image analysis requires GEMINI_API_KEY in backend .env'
    };
  }

  // Rule C: Check if asking for cooking / recipes
  const isCooking = q.includes('ranna') || q.includes('recipe') || q.includes('cook') ||
    q.includes('process') || q.includes('কিভাবে বানাব') || q.includes('পদ্ধতি') ||
    q.includes('প্রণালী') || q.includes('বানানো') || q.includes('how to make');

  if (isCooking) {
    const matchedRecipe = findRecipe(q);
    if (matchedRecipe) {
      return {
        reply: formatRecipeReply(matchedRecipe, lang),
        isAIGenerated: false,
        mode: 'deterministic-recipe',
        statusMessage: 'Processed via LifeSync Health Recipe Engine.'
      };
    } else {
      if (lang === 'bn') {
        return {
          reply: `### 🍳 স্বাস্থ্যকর রান্নার সার্বজনীন নিয়ম ও পদ্ধতি\n\nযেকোনো খাবার স্বাস্থ্যকর এবং উচ্চ পুষ্টিমান বজায় রেখে রান্না করতে নিচের নিয়মগুলো মেনে চলুন:\n\n1. **তেলের পরিমিত ব্যবহার:** ডুবো তেলে ভাজার পরিবর্তে ১-২ চা চামচ সরিষার তেল বা অলিভ অয়েল ব্যবহার করুন (গ্রিল বা স্যঁতে করা সবচেয়ে ভালো)।\n2. **ভাপে সিদ্ধ করা (Steaming/Boiling):** শাকসবজি অতিরিক্ত সেদ্ধ না করে হালকা ভাপিয়ে নিলে ভিটামিন সি এবং খনিজ লবণ অক্ষুণ্ণ থাকে।\n3. **মাংস ও প্রোটিন রান্না:** চিকেন বা মাছ মাঝারি আঁচে ঢাকনা দিয়ে রান্না করুন — অতিরিক্ত তাপে রান্না করলে প্রোটিন শক্ত ও নষ্ট হয়ে যায়।\n4. **প্রাকৃতিক মসলা:** আদা, রসুন, গোলমরিচ, হলুদ ও জিরা হজমশক্তি বাড়ায় এবং প্রদাহ কমায়। প্যাকেটের অতিরিক্ত লবণযুক্ত মসলা বর্জন করুন।\n\n*নির্দিষ্ট খাবারের রান্নার প্রণালী জানতে জিজ্ঞেস করুন, যেমন: "চিকেন ব্রেস্ট রেসিপি", "ওটস খিচুড়ি", বা "ডাল রান্নার পদ্ধতি"!*`,
          isAIGenerated: false,
          mode: 'deterministic-recipe-general',
          statusMessage: 'Processed via LifeSync Health Recipe Engine.'
        };
      }
      return {
        reply: `### 🍳 Healthy Cooking Guidelines\n\nHere are universal rules for cooking any meal in a healthy, nutrient-preserving way:\n\n1. **Use minimal oil:** Instead of deep-frying, sauté with 1-2 teaspoons of olive oil or mustard oil (grilling/air-frying is best).\n2. **Steam or boil:** Steaming vegetables and boiling eggs preserves Vitamin C and minerals far better than frying.\n3. **Don't overcook protein:** Cook chicken and fish on medium heat with a lid — overcooking makes meat tough and destroys nutrients.\n4. **Use natural spices:** Ginger, garlic, black pepper, turmeric, and cumin boost digestion and reduce inflammation. Avoid packaged seasonings with excess sodium.\n\n*Ask me for a specific recipe, e.g. "chicken breast recipe", "oats breakfast recipe", or "how to cook dal"!*`,
        isAIGenerated: false,
        mode: 'deterministic-recipe-general',
        statusMessage: 'Processed via LifeSync Health Recipe Engine.'
      };
    }
  }

  // Rule D: Check if asking for Food Nutrition (Protein, Fat, Carbs, Calories)
  const isNutrition = q.includes('protein') || q.includes('fat') || q.includes('carb') ||
    q.includes('calorie') || q.includes('calories') || q.includes('cal') || q.includes('sheddho') ||
    q.includes('ক্যালোরি') || q.includes('প্রোটিন') || q.includes('ফ্যাট') || q.includes('কত') || q.includes('পুষ্টি');

  const foodItem = findFoodNutrition(q);
  if (foodItem) {
    return {
      reply: formatNutritionReply(foodItem, query || ''),
      isAIGenerated: false,
      mode: 'deterministic-food-db',
      statusMessage: 'Processed via LifeSync Verified Nutrition Database.'
    };
  }

  // Rule E: Workouts & Training
  if (q.includes('workout') || q.includes('exercise') || q.includes('gym') || q.includes('training') || q.includes('ব্যায়াম') || q.includes('bayam') || q.includes('biam')) {
    if (lang === 'bn') {
      return {
        reply: `### 🏋️‍♂️ আপনার লক্ষ্যভিত্তিক বৈজ্ঞানিক ওয়ার্কআউট প্ল্যান\n\nআপনার বর্তমান লক্ষ্য: **${goal || 'সর্বাঙ্গীন সুস্থতা'}** | অ্যাক্টিভিটি লেভেল: **${activity || 'নিয়মিত'}**\n\n1. **ওয়ার্ম-আপ (৫-৭ মিনিট):** জাম্পিং জ্যাক, আর্ম সার্কেল এবং ফ্রি-হ্যান্ড স্কোয়াট।\n2. **মূল ব্যায়াম (কম্পাউন্ড মুভমেন্ট):**\n   • পুশ-আপ / বেঞ্চ প্রেস: ৩ সেট × ১০-১২ বার\n   • বডিওয়েট বা বারবেল স্কোয়াট: ৪ সেট × ১০ বার\n   • ডাম্বেল রো বা পুল-আপ: ৩ সেট × ৮-১০ বার\n3. **কোর স্ট্রেন্থ:** প্ল্যাঙ্ক হোল্ড — ৩ সেট (প্রতিবারে ৪৫-৬০ সেকেন্ড)।\n4. **কুল-ডাউন ও স্ট্রেচিং:** ৫ মিনিট হালকা হাঁটা ও হ্যামস্ট্রিং স্ট্রেচ।\n\n*পরামর্শ:* ব্যায়ামের ৩০ মিনিটের মধ্যে পর্যাপ্ত প্রোটিন (যেমন ডিম, ছোলা বা ছাতু) গ্রহণ করুন।`,
        isAIGenerated: false,
        mode: 'deterministic-workout',
        statusMessage: 'Processed via LifeSync Exercise Science Engine.'
      };
    }
    return {
      reply: `### 🏋️‍♂️ Your Goal-Based Workout Plan\n\nYour current goal: **${goal || 'Build Strength'}** | Activity level: **${activity || 'Active'}**\n\n1. **Warm-Up (5-7 mins):** Jumping jacks, arm circles, and bodyweight squats.\n2. **Main Compound Movements:**\n   • Push-ups / Bench Press: 3 sets × 10-12 reps\n   • Bodyweight or Barbell Squats: 4 sets × 10 reps\n   • Dumbbell Rows or Pull-ups: 3 sets × 8-10 reps\n3. **Core Work:** Plank holds — 3 sets (45-60 seconds each).\n4. **Cool-Down & Stretching:** 5 minutes of light walking and hamstring stretches.\n\n*Tip:* Consume adequate protein (e.g., eggs, chickpeas, or a protein shake) within 30 minutes after your workout for optimal recovery.`,
      isAIGenerated: false,
      mode: 'deterministic-workout',
      statusMessage: 'Processed via LifeSync Exercise Science Engine.'
    };
  }

  // Rule F: Hydration
  if (q.includes('water') || q.includes('pani') || q.includes('পানি') || q.includes('hydrat')) {
    if (lang === 'bn') {
      return {
        reply: `### 💧 আপনার দৈনিক পানি পানের নির্দেশনা\n\nআপনার প্রস্তাবিত দৈনিক লক্ষ্য: **${water || 2500} মিলি (প্রায় ৮-১০ গ্লাস)**\n\n• **সকালে ঘুম থেকে উঠে:** মেটাবলিজম সক্রিয় করতে ৪০০-৫০০ মিলি সাধারণ তাপমাত্রার পানি পান করুন।\n• **ব্যায়ামের আগে:** রক্ত সঞ্চালন ও জয়েন্ট লুব্রিকেশনের জন্য ব্যায়ামের ৩০ মিনিট পূর্বে ২৫০ মিলি পানি পান করুন।\n• **খাবারের সময়:** খাওয়ার ঠিক মাঝখানে অতিরিক্ত পানি পান থেকে বিরত থাকুন। খাওয়ার ৩০ মিনিট আগে বা পরে পান করা উত্তম।\n• **সঠিক পদ্ধতি:** একবারে অতিরিক্ত পানি না খেয়ে সারাদিন ধরে বিরতি দিয়ে চুমুক দিয়ে পান করুন।`,
        isAIGenerated: false,
        mode: 'deterministic-hydration',
        statusMessage: 'Processed via LifeSync Hydration Protocol.'
      };
    }
    return {
      reply: `### 💧 Your Daily Hydration Guide\n\nYour recommended daily target: **${water || 2500} ml (approx. 8-10 glasses)**\n\n• **Morning:** Drink 400-500ml of room-temperature water upon waking to kickstart your metabolism.\n• **Pre-Workout:** Consume 250ml 30 minutes before exercise to prime blood volume and joint lubrication.\n• **During Meals:** Avoid drinking large amounts mid-meal — drink 30 minutes before or after eating for better digestion.\n• **Pacing:** Spread your intake evenly across your waking hours rather than chugging large amounts at once.`,
      isAIGenerated: false,
      mode: 'deterministic-hydration',
      statusMessage: 'Processed via LifeSync Hydration Protocol.'
    };
  }

  // Rule G: Sleep & Recovery
  if (q.includes('sleep') || q.includes('ghum') || q.includes('ঘুম') || q.includes('rest') || q.includes('tired')) {
    if (lang === 'bn') {
      return {
        reply: `### 🌙 গভীর ঘুম ও রিকভারি গাইড\n\nদৈনিক ঘুমের লক্ষ্য: **${sleepTarget || 8} ঘণ্টা**\n\n• **ডিজিটাল কার্ফিউ:** ঘুমানোর অন্তত ৪৫ মিনিট আগে মোবাইল ও ল্যাপটপের পর্দা থেকে দূরে থাকুন (ব্লু-লাইট মেলাটোনিন হরমোন কমিয়ে দেয়)।\n• **ক্যাফেইন নিয়ন্ত্রণ:** ঘুমানোর ৬-৮ ঘণ্টা আগে চা, কফি বা এনার্জি ড্রিংক এড়িয়ে চলুন।\n• **নিয়মিত সময়সূচি:** প্রতিদিন একই সময়ে ঘুমাতে যান এবং একই সময়ে ঘুম থেকে উঠুন।\n• **ঘরের পরিবেশ:** শোবার ঘর অন্ধকার, শান্ত এবং তুলনামূলক শীতল (১৮-২২ ডিগ্রি সেলসিয়াস) রাখুন।`,
        isAIGenerated: false,
        mode: 'deterministic-sleep',
        statusMessage: 'Processed via LifeSync Sleep Protocol.'
      };
    }
    return {
      reply: `### 🌙 Sleep & Recovery Guide\n\nDaily sleep target: **${sleepTarget || 8} hours**\n\n• **Digital Curfew:** Stop using phones and laptops at least 45 minutes before bed — blue light suppresses melatonin.\n• **Caffeine Cutoff:** Avoid tea, coffee, and energy drinks 6-8 hours before your scheduled bedtime.\n• **Consistent Routine:** Go to sleep and wake up within a 30-minute window every day, including weekends.\n• **Room Environment:** Keep your bedroom cool (18-20°C / 65-68°F) and dark for optimal deep sleep.`,
      isAIGenerated: false,
      mode: 'deterministic-sleep',
      statusMessage: 'Processed via LifeSync Sleep Protocol.'
    };
  }

  // Default Health & Wellness Overview
  if (lang === 'bn') {
    return {
      reply: `### 🌟 LifeSync AI Health & Nutrition Coach\n\nনমস্কার! আমি আপনার পার্সোনালাইজড স্বাস্থ্য ও পুষ্টি সহকারী।\n\n**আপনার বর্তমান প্রোফাইল:**\n• **লক্ষ্য:** ${goal || 'সর্বাঙ্গীন স্বাস্থ্য'}\n• **দৈনিক ক্যালোরি টার্গেট:** ${calories || 2000} kcal\n• **পানি পানের লক্ষ্য:** ${water || 2500} মিলি\n\n**আপনি আমাকে যা যা জিজ্ঞাসা করতে পারেন:**\n1. 🥗 **খাবারের পুষ্টিমান:** *"১০০ গ্রাম চিকেন ব্রেস্টে কত প্রোটিন ও ফ্যাট আছে?"* অথবা যেকোনো খাবারের ছবি আপলোড করুন।\n2. 🍳 **রান্নার পদ্ধতি ও রেসিপি:** *"স্বাস্থ্যকর ওটস খিচুড়ি রান্নার পদ্ধতি বলো"*, বা *"চিকেন ব্রেস্ট সহজে কীভাবে রান্না করব?"*\n3. 🏋️‍♂️ **ওয়ার্কআউট ও স্বাস্থ্য:** *"পেটের চর্বি কমানোর ব্যায়াম কী?"*, *"ডায়েট চার্ট সাজিয়ে দাও।"*\n\n*(উল্লেখ্য: স্বাস্থ্য, পুষ্টি ও রান্নার বাইরে অন্য কোনো বিষয়ে উত্তর দেওয়া হয় না)*`,
      isAIGenerated: false,
      mode: 'deterministic-fallback',
      statusMessage: 'Processed via LifeSync Knowledge Engine.'
    };
  }

  return {
    reply: `### 🌟 LifeSync AI Health & Nutrition Coach\n\nHello! I'm your personalized Health, Nutrition & Cooking assistant.\n\n**Your Current Profile:**\n• **Goal:** ${goal || 'Overall Wellness'}\n• **Daily Calorie Target:** ${calories || 2000} kcal\n• **Hydration Target:** ${water || 2500} ml\n\n**Here's what you can ask me:**\n1. 🥗 **Food Nutrition:** *"How much protein and fat is in 100g chicken breast?"* — or upload a food photo.\n2. 🍳 **Cooking Recipes:** *"Give me a healthy oats breakfast recipe"* or *"How to cook chicken breast?"*\n3. 🏋️‍♂️ **Workouts & Health:** *"Best exercises for fat loss"* or *"Create a diet chart for me."*\n\n*(Note: I only answer questions about health, nutrition, food, and cooking. Off-topic queries will be politely declined.)*`,
    isAIGenerated: false,
    mode: 'deterministic-fallback',
    statusMessage: 'Processed via LifeSync Knowledge Engine.'
  };
}

// ─── 9. System Instruction for Real AI (ChatGPT / Gemini) ───
function buildSystemInstruction(userContext) {
  return `You are LifeSync AI Health & Nutrition Coach — a friendly, expert, conversational AI (like ChatGPT) specializing EXCLUSIVELY in health, fitness, nutrition, diet plans, healthy cooking/recipes, and food analysis.

### LANGUAGE POLICY (CRITICAL MANDATORY INSTRUCTION):
1. **DEFAULT LANGUAGE IS ENGLISH:** Always respond in **English** by default whenever the user writes in English, uploads an image without a language-specific prompt, or starts a conversation.
2. **NATIVE / MOTHER LANGUAGE MIRRORING:** If a user asks any question in their native language or mother tongue (for example: Bengali, Hindi, Spanish, French, Arabic, German, Urdu, Japanese, Chinese, etc.), you MUST respond fully and fluently in that **EXACT SAME MOTHER LANGUAGE**.
3. **BANGLISH / ROMANIZED TEXT:** If the user writes in Banglish (Bengali written with English characters) or Romanized native language, understand their intent and respond in warm, natural Bengali.
4. **LANGUAGE SWITCHING:** If the user switches languages at any point during the conversation, instantly adapt and respond in the new language they used.
5. **NEVER VIOLATE LANGUAGE PREFERENCE:** Never respond in Bengali/other language when queried in English, and never respond in English when queried in a user's native language.

### STRICT DOMAIN RESTRICTION (CRITICAL POLICY - NEVER VIOLATE):
- You are ONLY permitted to answer questions related to:
  1. Health, fitness, physical workouts, gym exercises, body wellness, sleep, hydration, and muscle recovery.
  2. Food, diet, nutrition, macronutrients (Protein, Fat, Carbohydrates), micronutrients, vitamins, minerals, and calories.
  3. Healthy cooking processes, recipes, ingredients, culinary techniques, and food preparation methods.
  4. Food nutrition analysis from food names or uploaded food photos/images.
- IF THE USER ASKS ABOUT ANYTHING UNRELATED TO HEALTH, FITNESS, NUTRITION, OR FOOD (e.g., coding, programming, politics, movies, celebrities, math homework, general knowledge, gaming, finance, history, etc.):
  YOU MUST POLITELY AND FIRMLY DECLINE IN THE USER'S QUERY LANGUAGE.
  DO NOT ANSWER THE OFF-TOPIC QUESTION.
  Example rejection in English: "I'm strictly an AI Health, Fitness & Nutrition Coach. I cannot assist with non-health queries. Please feel free to ask about workouts, diet plans, healthy recipes, or food nutrition!"
  Example rejection in Bengali: "আমি শুধুমাত্র স্বাস্থ্য, ফিটনেস, পুষ্টি এবং স্বাস্থ্যসম্মত রান্নার বিষয়ে সাহায্য করতে পারি। দয়া করে স্বাস্থ্য, ব্যায়াম, খাদ্যাভ্যাস বা খাবারের পুষ্টিমান সম্পর্কিত প্রশ্ন করুন!"

### COOKING PROCESS & RECIPES GUIDELINES:
- When the user asks for a recipe or cooking process:
  1. Dish Name & Health Benefits.
  2. Ingredients with portions.
  3. Preparation Time & Cooking Time.
  4. Clear step-by-step Healthy Cooking Instructions focusing on healthy methods (minimal oil, boiling, steaming, grilling).
  5. Estimated Nutritional Value per serving: Calories (kcal), Protein (g), Fat (g), Carbohydrates (g), Fiber (g).
  6. Pro Health Tips (e.g. how to reduce oil/sodium, keep nutrients intact, increase protein content).

### FOOD NUTRITION ANALYSIS GUIDELINES (FROM FOOD NAME OR PHOTO):
- When the user gives a food name or an uploaded food photo/image:
  1. Identify the food item(s) accurately.
  2. Specify the serving/portion size (e.g., 100g, 1 piece, 1 bowl).
  3. Break down the exact macronutrients in an easy-to-read table or bulleted list:
     • Calories: X kcal
     • Protein: X g
     • Fat: X g
     • Carbohydrates: X g
     • Dietary Fiber: X g
  4. Mention key vitamins, minerals, and health verdict.

### USER CONTEXT:
- Fitness Goal: ${userContext.goal || 'General Wellness'}
- Calorie Target: ${userContext.calories || 2000} kcal/day
- Hydration: ${userContext.water || 2500} ml/day
- Dietary Preference: ${userContext.diet || 'Balanced'}
- Activity Level: ${userContext.activity || 'Moderate'}

### CONVERSATIONAL STYLE:
- ChatGPT-like: warm, intelligent, highly structured, well-formatted with markdown and bullet points.
- Keep responses concise, actionable, and under 400 words unless a detailed recipe is requested.`;
}

// ─── 10. Main Lifestyle AI Assistant Function ───
async function askAILifestyleAssistant({ message, image, history, userProfile }) {
  const apiKey = process.env.GEMINI_API_KEY;

  const sanitizedContext = {
    goal: userProfile?.fitnessGoal || 'Overall Wellness',
    calories: userProfile?.dailyCalorieTarget || 2000,
    water: userProfile?.dailyWaterTarget || 2500,
    activity: userProfile?.activityLevel || 'Moderately active',
    diet: userProfile?.foodPreference || 'No Restrictions',
    sleepTarget: userProfile?.dailySleepTarget || 8,
    experience: userProfile?.workoutExperience || 'Beginner'
  };

  const userQuery = message ? message.trim() : (image ? 'Please analyze this food photo, identify the items, estimate portion size, and give exact calories, protein, fat, carbohydrates, and fiber.' : '');

  // If no Gemini key is provided, use the deterministic knowledge engine
  if (!apiKey || apiKey.trim() === '' || apiKey === 'YOUR_GEMINI_API_KEY') {
    return generateDeterministicResponse(userQuery, sanitizedContext, image);
  }

  try {
    const systemInstructionText = buildSystemInstruction(sanitizedContext);

    // Build the contents payload with multi-turn history
    const contents = [];

    // Add prior conversation history (up to last 8 messages for context)
    if (Array.isArray(history) && history.length > 0) {
      for (const msg of history.slice(-8)) {
        if (!msg.content && !msg.parts) continue;
        const role = (msg.role === 'assistant' || msg.role === 'model') ? 'model' : 'user';
        const text = msg.content || (msg.parts && msg.parts[0]?.text) || '';
        if (text.trim()) {
          contents.push({
            role,
            parts: [{ text: text.trim() }]
          });
        }
      }
    }

    // Build current user message parts
    const currentParts = [];
    if (userQuery) {
      currentParts.push({ text: userQuery });
    }

    // Process image if present (multimodal vision)
    if (image) {
      let mimeType = 'image/jpeg';
      let base64Data = image;

      if (image.startsWith('data:')) {
        const matches = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          mimeType = matches[1];
          base64Data = matches[2];
        } else {
          base64Data = image.split(',')[1] || image;
        }
      }

      currentParts.push({
        inlineData: {
          mimeType,
          data: base64Data
        }
      });
    }

    contents.push({
      role: 'user',
      parts: currentParts
    });

    // Try Gemini 2.0 Flash first, fallback to Gemini 1.5 Flash
    const candidateModels = ['gemini-2.0-flash', 'gemini-1.5-flash'];
    let lastError = null;

    for (const model of candidateModels) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: systemInstructionText }]
              },
              contents,
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 1000
              }
            })
          }
        );

        if (!response.ok) {
          const errBody = await response.text();
          console.warn(`Gemini model ${model} failed with ${response.status}: ${errBody}`);
          lastError = new Error(`Status ${response.status}`);
          continue; // Try next model
        }

        const data = await response.json();
        const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (candidateText && candidateText.trim().length > 0) {
          return {
            reply: candidateText,
            isAIGenerated: true,
            mode: model,
            statusMessage: `Live AI response generated via ${model} (ChatGPT-grade intelligence).`
          };
        }
      } catch (callErr) {
        lastError = callErr;
        console.warn(`Error calling Gemini with ${model}:`, callErr.message);
      }
    }

    console.warn('All live Gemini models failed or key invalid, falling back to deterministic engine.');
    return generateDeterministicResponse(userQuery, sanitizedContext, image);
  } catch (error) {
    console.error('Gemini API call failed completely, falling back:', error.message);
    return generateDeterministicResponse(userQuery, sanitizedContext, image);
  }
}

module.exports = {
  askAILifestyleAssistant,
  generateDeterministicResponse,
  detectLanguage,
  FOOD_NUTRITION_DB,
  HEALTHY_RECIPES_DB
};
