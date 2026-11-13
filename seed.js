require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const Home = require('./models/home');
const User = require('./models/user');

const DB_PATH = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/Airbnb";

async function seed() {
  try {
    console.log('Connecting to MongoDB:', DB_PATH);
    await mongoose.connect(DB_PATH);
    console.log('Connected to MongoDB!');

    // Seed Homes if none exist
    const homeCount = await Home.countDocuments();
    if (homeCount === 0) {
      console.log('No homes found. Seeding initial homes from data/homes.json...');
      const homesFilePath = path.join(__dirname, 'data', 'homes.json');
      if (fs.existsSync(homesFilePath)) {
        const rawData = fs.readFileSync(homesFilePath, 'utf-8');
        const homesData = JSON.parse(rawData);
        
        const homesToInsert = homesData.map(h => ({
          houseName: h.houseName || h.homeName || 'Cozy Stay',
          Price: String(h.Price || '100'),
          Location: h.Location || 'Various Locations',
          Rating: String(h.Rating || '5'),
          PhotoURL: Array.isArray(h.PhotoURL) ? h.PhotoURL : (h.PhotoURL ? [h.PhotoURL] : []),
          description: h.description || `${h.houseName || 'Beautiful home'} located in ${h.Location || 'a scenic spot'}. Enjoy your vacation with great amenities.`
        }));

        await Home.insertMany(homesToInsert);
        console.log(`Successfully seeded ${homesToInsert.length} homes!`);
      }
    } else {
      console.log(`Database already has ${homeCount} homes.`);
    }

    // Seed test users if none exist
    const hostEmail = 'host@example.com';
    const guestEmail = 'guest@example.com';
    const shivamEmail = 'solanki.shivam2015@gmail.com';

    const existingHost = await User.findOne({ email: hostEmail });
    if (!existingHost) {
      const hashedPassword = await bcrypt.hash('123456', 12);
      await User.create({
        firstName: 'Demo',
        lastName: 'Host',
        email: hostEmail,
        password: hashedPassword,
        userType: 'host',
        favouriteHomes: []
      });
      console.log(`Created default host user: ${hostEmail} / password: 123456`);
    }

    const existingShivam = await User.findOne({ email: shivamEmail });
    if (!existingShivam) {
      const hashedPassword = await bcrypt.hash('123', 12);
      await User.create({
        firstName: 'Shivam',
        lastName: 'Solanki',
        email: shivamEmail,
        password: hashedPassword,
        userType: 'host',
        favouriteHomes: []
      });
      console.log(`Created host user: ${shivamEmail} / password: 123`);
    }

    const existingGuest = await User.findOne({ email: guestEmail });
    if (!existingGuest) {
      const hashedPassword = await bcrypt.hash('123456', 12);
      await User.create({
        firstName: 'Demo',
        lastName: 'Guest',
        email: guestEmail,
        password: hashedPassword,
        userType: 'guest',
        favouriteHomes: []
      });
      console.log(`Created default guest user: ${guestEmail} / password: 123456`);
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();

