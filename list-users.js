// Script to list all users in the database
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user');

const DB_PATH = "mongodb+srv://solanki_db_user:Database%40203132@learndatabase.oy7zqnv.mongodb.net/Airbnb?appName=LearnDatabase";

async function listUsers() {
  try {
    await mongoose.connect(DB_PATH);
    console.log('Connected to MongoDB');

    const users = await User.find({});
    
    console.log(`\nFound ${users.length} user(s):\n`);
    
    users.forEach((user, index) => {
      console.log(`User ${index + 1}:`);
      console.log('  Email:', user.email);
      console.log('  Name:', user.firstName, user.lastName);
      console.log('  UserType:', user.userType);
      console.log('  Password hash:', user.password);
      console.log('  Is properly hashed?', user.password.startsWith('$2'));
      console.log('');
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

listUsers();
