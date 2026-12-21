const dotenv = require("dotenv");
const mongoose = require("mongoose");
const Menu = require("../Models/Menu");

dotenv.config();

const menuItems = [
  {
    name: "Cozy House Espresso",
    description: "A rich, balanced double shot with notes of dark chocolate.",
    price: 180,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900",
    isAvailable: true,
    isFeatured: true,
  },
  {
    name: "Classic Flat White",
    description: "Velvety steamed milk poured over our smooth house espresso.",
    price: 260,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900",
    isAvailable: true,
    isFeatured: true,
  },
  {
    name: "Himalayan Honey Latte",
    description: "A comforting latte gently sweetened with local Himalayan honey.",
    price: 320,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900",
    isAvailable: true,
    isFeatured: true,
  },
  {
    name: "Dark Chocolate Mocha",
    description: "Espresso and rich chocolate, finished with silky steamed milk.",
    price: 330,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=900",
    isAvailable: true,
    isFeatured: true,
  },
  {
    name: "Slow Pour Coffee",
    description: "A clean, aromatic single-origin brew prepared to order.",
    price: 280,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Masala Milk Tea",
    description: "Black tea simmered with milk and our warming house spices.",
    price: 160,
    category: "Tea",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900",
    isAvailable: true,
    isFeatured: true,
  },
  {
    name: "Lemon Ginger Green Tea",
    description: "A light green tea steeped with fresh ginger and lemon.",
    price: 190,
    category: "Tea",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Iced Vanilla Latte",
    description: "Chilled espresso, milk, and a touch of vanilla over ice.",
    price: 300,
    category: "Cold Drinks",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900",
    isAvailable: true,
    isFeatured: true,
  },
  {
    name: "Caramel Cold Coffee",
    description: "A refreshing blend of cold-brew coffee, milk, and caramel.",
    price: 340,
    category: "Cold Drinks",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Fresh Mint Lemonade",
    description: "Freshly squeezed lemon with garden mint and a little sparkle.",
    price: 220,
    category: "Cold Drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdab765c7950?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Avocado & Egg Toast",
    description: "Smashed avocado, soft egg, and chilli flakes on toasted sourdough.",
    price: 380,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900",
    isAvailable: true,
    isFeatured: true,
  },
  {
    name: "Warm Butter Croissant",
    description: "A flaky, golden croissant served warm from the oven.",
    price: 220,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Cozy Breakfast Plate",
    description: "Eggs, grilled tomato, toast, and seasonal breakfast sides.",
    price: 480,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Fudgy Chocolate Brownie",
    description: "A soft-centered chocolate brownie baked in our kitchen.",
    price: 240,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
    isAvailable: true,
    isFeatured: true,
  },
  {
    name: "New York Cheesecake",
    description: "Creamy baked cheesecake with a buttery biscuit base.",
    price: 350,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Cinnamon Morning Roll",
    description: "Soft, buttery dough rolled with cinnamon sugar and a light glaze.",
    price: 260,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Grilled Veggie Sandwich",
    description: "Toasted bread layered with seasonal vegetables and house spread.",
    price: 320,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900",
    isAvailable: true,
    isFeatured: false,
  },
  {
    name: "Crispy Chilli Potatoes",
    description: "Golden potato bites tossed with sesame, herbs, and house chilli sauce.",
    price: 290,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900",
    isAvailable: true,
    isFeatured: false,
  },
];

async function seedMenu() {
  await mongoose.connect(process.env.MONGO_URI);

  const names = menuItems.map((item) => item.name);
  const existingItems = await Menu.find({ name: { $in: names } })
    .select("name")
    .lean();
  const existingNames = new Set(existingItems.map((item) => item.name));
  const itemsToInsert = menuItems.filter((item) => !existingNames.has(item.name));

  if (itemsToInsert.length > 0) {
    await Menu.insertMany(itemsToInsert);
  }

  const totalItems = await Menu.countDocuments();
  console.log(`Menu seed complete: added ${itemsToInsert.length} items; ${totalItems} total menu items.`);
}

seedMenu()
  .catch((error) => {
    console.error("Menu seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
