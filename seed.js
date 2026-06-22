const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sweet_crumbs_bakery?directConnection=true';

const seedProducts = [
  {
    name: 'Malt Chocolate Cake',
    price: 2500.00,
    category: 'Cake',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
    description: 'Decadent chocolate sponge layered with rich malt chocolate ganache. A signature classic.'
  },
  {
    name: 'Ferrero Rocher Cake',
    price: 3200.00,
    category: 'Cake',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&q=80',
    description: 'Premium chocolate cake with hazelnut crunch and roasted hazelnuts, topped with Ferrero chocolates.'
  },
  {
    name: 'Lotus Tres Leches',
    price: 1800.00,
    category: 'Cake',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80',
    description: 'Ultra soft three-milk cake, topped with rich Lotus Biscoff spread and crushed biscuit crumbs.'
  },
  {
    name: 'Red Velvet Cake',
    price: 2800.00,
    category: 'Cake',
    image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&q=80',
    description: 'Classic rich red velvet sponge layered with smooth and creamy cream cheese frosting.'
  },
  {
    name: 'Nutella Brownie',
    price: 350.00,
    category: 'Pastry',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80',
    description: 'Gooey, fudgy brownie completely loaded and topped with pure Nutella.'
  },
  {
    name: 'Lotus Cheesecake Slice',
    price: 550.00,
    category: 'Pastry',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80',
    description: 'Creamy New York style baked cheesecake layered with premium Lotus Biscoff spread.'
  },
  {
    name: 'Chocolate Eclair',
    price: 250.00,
    category: 'Pastry',
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?w=800&q=80',
    description: 'Choux pastry filled with vanilla custard and dipped in rich chocolate ganache.'
  },
  {
    name: 'Nutella Stuffed Cookie',
    price: 300.00,
    category: 'Cookie',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80',
    description: 'Soft and chewy chocolate chip cookie with a molten Nutella center.'
  },
  {
    name: 'Chunky Chocolate Cookie',
    price: 250.00,
    category: 'Cookie',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=800&q=80',
    description: 'Thick, buttery cookie loaded with premium Belgian chocolate chunks.'
  },
  {
    name: 'Cold Coffee',
    price: 450.00,
    category: 'Drink',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80',
    description: 'Classic chilled coffee blended with ice cream and chocolate syrup.'
  },
  {
    name: 'Lotus Biscoff Shake',
    price: 650.00,
    category: 'Drink',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80',
    description: 'Thick milkshake blended with Lotus Biscoff spread, topped with whipped cream and crushed biscuit.'
  },
  {
    name: 'Iced Caramel Macchiato',
    price: 550.00,
    category: 'Drink',
    image: 'https://images.unsplash.com/photo-1557142046-c704a3adf364?w=800&q=80',
    description: 'Fresh espresso poured over cold milk and ice, finished with a sweet caramel drizzle.'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({}); // Clear existing products
    console.log('Cleared existing products');

    await Product.insertMany(seedProducts);
    console.log('Successfully seeded database with premium products');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
