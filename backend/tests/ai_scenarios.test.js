const { askAILifestyleAssistant, FOOD_NUTRITION_DB, HEALTHY_RECIPES_DB } = require('../services/aiService');

async function test(label, input, expectMode) {
  const res = await askAILifestyleAssistant(input);
  const pass = expectMode ? res.mode === expectMode : true;
  const icon = pass ? '✅' : '❌';
  console.log(`${icon} ${label}`);
  console.log(`   Mode: ${res.mode} | AI: ${res.isAIGenerated}`);
  console.log(`   Reply (first 120 chars): ${res.reply.replace(/\n/g, ' ').slice(0, 120)}`);
  if (!pass) console.log(`   EXPECTED: ${expectMode}`);
  console.log('');
  return pass;
}

async function main() {
  let passed = 0, failed = 0;

  console.log('═══════════════════════════════════════════');
  console.log('  LifeSync AI — Comprehensive Scenario Tests');
  console.log('═══════════════════════════════════════════\n');

  // 1. OFF-TOPIC REJECTIONS (must be guardrail)
  console.log('--- 1. OFF-TOPIC REJECTION TESTS ---\n');

  const offTopics = [
    ['Coding query', { message: 'Write me a python quicksort' }],
    ['Politics query', { message: 'Who is the president of USA' }],
    ['Movie query', { message: 'Best Bollywood movies of 2025' }],
    ['Song request', { message: 'Amake ekta gaan shonao' }],
    ['Math homework', { message: 'Solve x^2 + 3x - 10 = 0' }],
    ['General knowledge', { message: 'What is the capital of France' }],
    ['Gaming query', { message: 'Best strategy for Fortnite' }],
    ['Stock market', { message: 'Should I buy Tesla stock today' }],
  ];

  for (const [label, input] of offTopics) {
    if (await test(label, input, 'deterministic-guardrail')) passed++; else failed++;
  }

  // 2. FOOD NUTRITION LOOKUPS (must be food-db)
  console.log('--- 2. FOOD NUTRITION LOOKUP TESTS ---\n');

  const foodLookups = [
    ['Chicken breast protein', { message: 'How much protein in 100g chicken breast?' }],
    ['Boiled egg calories', { message: 'dim sheddho er calories koto' }],
    ['Paneer nutrition', { message: '100g paneer a koto protein o fat ache?' }],
    ['Rice nutrition', { message: 'white rice er nutrition ki' }],
    ['Banana nutrition', { message: 'banana te koto calorie ache' }],
    ['Dal protein', { message: 'masoor dal er protein koto' }],
    ['Salmon fat content', { message: 'salmon fish fat content' }],
    ['Oats fiber', { message: 'oats er fiber koto' }],
  ];

  for (const [label, input] of foodLookups) {
    if (await test(label, input, 'deterministic-food-db')) passed++; else failed++;
  }

  // 3. COOKING RECIPE TESTS (must be recipe or recipe-general)
  console.log('--- 3. COOKING / RECIPE TESTS ---\n');

  const recipes = [
    ['Chicken cooking process', { message: 'chicken breast ranna korar process bolo' }, 'deterministic-recipe'],
    ['Egg recipe', { message: 'boiled egg salad recipe dao' }, 'deterministic-recipe'],
    ['Khichuri recipe', { message: 'oats khichuri kivabe ranna korbo' }, 'deterministic-recipe'],
    ['Dal cooking', { message: 'masoor dal ranna korar process' }, 'deterministic-recipe'],
    ['Fish cooking', { message: 'mach ranna korar healthy process bolo' }, 'deterministic-recipe'],
    ['Oats breakfast recipe', { message: 'oats recipe for breakfast' }, 'deterministic-recipe'],
    ['General cook query', { message: 'how to cook healthy food at home' }, 'deterministic-recipe-general'],
  ];

  for (const [label, input, mode] of recipes) {
    if (await test(label, input, mode)) passed++; else failed++;
  }

  // 4. HEALTH TOPIC TESTS (workout, sleep, water)
  console.log('--- 4. HEALTH TOPIC TESTS ---\n');

  const healthTopics = [
    ['Workout plan', { message: 'Give me a good workout plan' }, 'deterministic-workout'],
    ['Bengali exercise query', { message: 'bayam korte chai ki korbo' }, 'deterministic-workout'],
    ['Water hydration', { message: 'How much water should I drink daily' }, 'deterministic-hydration'],
    ['Sleep advice', { message: 'How to improve sleep quality' }, 'deterministic-sleep'],
  ];

  for (const [label, input, mode] of healthTopics) {
    if (await test(label, input, mode)) passed++; else failed++;
  }

  // 5. GREETINGS (should not be guardrail)
  console.log('--- 5. GREETING TESTS ---\n');

  const greetings = [
    ['Hello greeting', { message: 'Hello' }, 'deterministic-fallback'],
    ['Hi greeting', { message: 'Hi' }, 'deterministic-fallback'],
    ['Bengali greeting', { message: 'Assalamu Alaikum' }, 'deterministic-fallback'],
  ];

  for (const [label, input, mode] of greetings) {
    if (await test(label, input, mode)) passed++; else failed++;
  }

  // 6. IMAGE (without API key)
  console.log('--- 6. IMAGE UPLOAD TEST ---\n');

  if (await test('Image without API key', {
    message: '',
    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRg=='
  }, 'deterministic-image-notice')) passed++; else failed++;

  // SUMMARY
  console.log('═══════════════════════════════════════════');
  console.log(`  RESULTS: ${passed} passed, ${failed} failed out of ${passed + failed} total`);
  console.log('═══════════════════════════════════════════');

  // DB stats
  console.log(`\n  Food Database: ${FOOD_NUTRITION_DB.length} items`);
  console.log(`  Recipe Database: ${HEALTHY_RECIPES_DB.length} recipes`);

  if (failed > 0) process.exit(1);
}

main();
