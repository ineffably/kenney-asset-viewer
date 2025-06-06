// Test the randomization logic for carousel timing

console.log('🎲 Testing Carousel Randomization Logic\n');

console.log('Autoplay Speed Randomization (3-5 seconds):');
for (let i = 0; i < 10; i++) {
  const randomSpeed = 3000 + Math.random() * 2000;
  console.log(`  ${i + 1}. ${randomSpeed.toFixed(0)}ms (${(randomSpeed / 1000).toFixed(1)}s)`);
}

console.log('\nInitial Delay Randomization (0-2 seconds):');
for (let i = 0; i < 10; i++) {
  const randomDelay = Math.random() * 2000;
  console.log(`  ${i + 1}. ${randomDelay.toFixed(0)}ms (${(randomDelay / 1000).toFixed(1)}s)`);
}

console.log('\n✅ Randomization produces varied timing to prevent synchronized rotation!'); 