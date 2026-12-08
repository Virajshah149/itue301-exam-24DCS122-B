const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    const existingHubs = await Hub.countDocuments();
    if (existingHubs === 0) {
      await Hub.insertMany([
        {
          name: 'Ahmedabad Central Hub',
          city: 'Ahmedabad',
          pincode: '380001',
          isOperational: true,
        },
        {
          name: 'Vadodara Express Hub',
          city: 'Vadodara',
          pincode: '390001',
          isOperational: true,
        },
        {
          name: 'Surat South Hub',
          city: 'Surat',
          pincode: '395001',
          isOperational: false,
        },
      ]);
      console.log('Seeded 3 hubs (including 1 non-operational hub).');
    } else {
      console.log('Hubs already exist, skipping hub seed.');
    }

    const existingAgent = await Customer.findOne({ email: 'agent@swiftparcel.com' });
    if (!existingAgent) {
      const hashedPassword = await bcrypt.hash('agent123', 10);
      await Customer.create({
        name: 'Delivery Agent',
        email: 'agent@swiftparcel.com',
        password: hashedPassword,
        phone: '9876543210',
        role: 'agent',
      });
      console.log('Seeded agent account: agent@swiftparcel.com / agent123');
    } else {
      console.log('Agent account already exists.');
    }

    await mongoose.disconnect();
    console.log('Seeding complete.');
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
}

seedDatabase();
