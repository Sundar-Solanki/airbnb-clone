// Script to reset user password with proper hashing
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user');

const DB_PATH = "mongodb+srv://solanki_db_user:Database%40203132@learndatabase.oy7zqnv.mongodb.net/Airbnb?appName=LearnDatabase";

async function resetPassword() {
  try {
    await mongoose.connect(DB_PATH);
    console.log('Connected to MongoDB');

    const email = 'solanki.shivam2015@gmail.com';
    const newPassword = '123'; // Your password
    
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log('User not found!');
      process.exit(1);
    }
    
    console.log('User found:', user.email);
    console.log('Current password hash:', user.password);
    console.log('Is properly hashed?', user.password.startsWith('$2'));
    
    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    console.log('New hashed password:', hashedPassword);
    
    // Update user password
    user.password = hashedPassword;
    await user.save();
    
    console.log('Password updated successfully!');
    
    // Test the new password
    const isValid = await bcrypt.compare(newPassword, user.password);
    console.log('Password verification test:', isValid ? 'PASSED' : 'FAILED');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

resetPassword();
