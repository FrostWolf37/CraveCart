import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const SEED = [
  { name: "Apples", category: "Fruits", quantity: 5, price: 1.99, image: "images/apples.jpeg", alt: "A pile of apples" },
  { name: "Bananas", category: "Fruits", quantity: 7, price: 1.00, image: "images/bananas.jpg", alt: "A bundle of bananas" },
  { name: "Mangos", category: "Fruits", quantity: 12, price: 1.25, image: "images/mangos.jpg", alt: "Two mangos and some sliced mango" },
  { name: "Strawberries", category: "Fruits", quantity: 7, price: 2.69, image: "images/strawberries.jpeg", alt: "A pile of strawberries" },
  { name: "Grapes", category: "Fruits", quantity: 3, price: 1.99, image: "images/grapes.jpg", alt: "A bundle of grapes" },
  { name: "Broccoli", category: "Vegetables", quantity: 7, price: 2.29, image: "images/broccoli.jpg", alt: "Two pieces of broccoli" },
  { name: "Celery", category: "Vegetables", quantity: 5, price: 1.00, image: "images/celery.jpg", alt: "A stalk and a stem of celery" },
  { name: "Carrots", category: "Vegetables", quantity: 8, price: 2.19, image: "images/carrots.jpg", alt: "A pile of carrots" },
  { name: "Cucumbers", category: "Vegetables", quantity: 12, price: 0.80, image: "images/cucumbers.jpg", alt: "Two cucumbers and sliced cucumber" },
  { name: "Cauliflower", category: "Vegetables", quantity: 7, price: 2.99, image: "images/cauliflower.jpg", alt: "A head of cauliflower" },
  { name: "Milk", category: "Dairy", quantity: 10, price: 2.62, image: "images/milk.jpg", alt: "A jug of milk" },
  { name: "Yogurt", category: "Dairy", quantity: 14, price: 2.99, image: "images/yogurt.jpg", alt: "A container of yogurt" },
  { name: "Cheese", category: "Dairy", quantity: 8, price: 1.99, image: "images/cheese.jpg", alt: "A package of cheese" },
  { name: "Ice cream", category: "Dairy", quantity: 10, price: 3.25, image: "images/ice_cream.jpg", alt: "A container of ice cream" },
  { name: "Cream cheese", category: "Dairy", quantity: 8, price: 1.65, image: "images/cream_cheese.jpg", alt: "A block of cream cheese" },
  { name: "Cakes", category: "Bakery", quantity: 3, price: 4.35, image: "images/cake.jpg", alt: "A cake in a plastic container" },
  { name: "Cookies", category: "Bakery", quantity: 7, price: 4.39, image: "images/cookies.jpg", alt: "A pack of cookies" },
  { name: "Bread", category: "Bakery", quantity: 10, price: 3.49, image: "images/bread.jpg", alt: "A bag of bread" },
  { name: "Pastries", category: "Bakery", quantity: 5, price: 3.85, image: "images/pastries.jpg", alt: "A package of croissants" },
  { name: "Donuts", category: "Bakery", quantity: 4, price: 3.75, image: "images/donuts.jpg", alt: "A container full of donuts" },
  { name: "Beef", category: "Meat & Seafood", quantity: 5, price: 5.99, image: "images/beef.jpg", alt: "A package of ground beef" },
  { name: "Pork", category: "Meat & Seafood", quantity: 7, price: 3.65, image: "images/pork.jpg", alt: "A package of ground pork" },
  { name: "Salmon", category: "Meat & Seafood", quantity: 3, price: 9.00, image: "images/salmon.jpg", alt: "A package of salmon" },
  { name: "Cod", category: "Meat & Seafood", quantity: 5, price: 10.89, image: "images/cod.jpg", alt: "A bag of cod" },
  { name: "Haddock", category: "Meat & Seafood", quantity: 10, price: 9.89, image: "images/haddock.jpg", alt: "A bag of haddock" },
  { name: "Water", category: "Beverages", quantity: 10, price: 3.55, image: "images/water.jpg", alt: "A package of water bottles" },
  { name: "Juice", category: "Beverages", quantity: 14, price: 2.45, image: "images/juice.jpg", alt: "A large bottle of juice" },
  { name: "Soda", category: "Beverages", quantity: 10, price: 1.00, image: "images/soda.jpeg", alt: "A large bottle of cola" },
  { name: "Coffee", category: "Beverages", quantity: 8, price: 12.65, image: "images/coffee.jpg", alt: "A container of coffee grounds" },
  { name: "Tea", category: "Beverages", quantity: 7, price: 1.00, image: "images/tea.jpg", alt: "A bottle of tea" },
  { name: "Crackers", category: "Snacks", quantity: 8, price: 2.45, image: "images/crackers.jpg", alt: "A box of crackers" },
  { name: "Fruit snacks", category: "Snacks", quantity: 12, price: 4.95, image: "images/fruit_snacks.jpg", alt: "A box of fruit snacks" },
  { name: "Popcorn", category: "Snacks", quantity: 12, price: 4.95, image: "images/popcorn.jpg", alt: "A box of popcorn bags" },
  { name: "Chocolate pudding", category: "Snacks", quantity: 16, price: 1.45, image: "images/chocolate_pudding.jpg", alt: "A pack of chocolate pudding cups" },
  { name: "Trail mix", category: "Snacks", quantity: 8, price: 6.39, image: "images/trail_mix.jpg", alt: "A bag of trail mix" },
];

async function main() {
  const count = await prisma.stock.count();
  if (count === 0) {
    await prisma.stock.createMany({ data: SEED });
    console.log(`Seeded ${SEED.length} items into stock.`);
  } else {
    console.log(`Stock already has ${count} items; skipping seed.`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
