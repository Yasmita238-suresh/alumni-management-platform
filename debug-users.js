require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./server/models/User');

async function debugUsers() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB\n');

    // Find all users
    const users = await User.find({});
    
    if (users.length === 0) {
      console.log('❌ No users found in database!');
      console.log('Run: node create-test-users.js to create test users\n');
      process.exit(0);
    }

    console.log(`Found ${users.length} user(s) in database:\n`);
    
    for (const user of users) {
      console.log('-----------------------------------');
      console.log('Username:', user.username);
      console.log('Email:', user.email);
      console.log('Role:', user.role);
      console.log('Is Active:', user.isActive);
      console.log('Password Hash:', user.password.substring(0, 20) + '...');
      console.log('Created At:', user.createdAt);
      
      // Test password comparison
      console.log('\nTesting passwords:');
      
      // Common test passwords
      const testPasswords = ['kiro@123', 'password123', 'admin123'];
      
      for (const testPass of testPasswords) {
        const isMatch = await bcrypt.compare(testPass, user.password);
        if (isMatch) {
          console.log(`  ✓ Password "${testPass}" matches!`);
        }
      }
      console.log('');
    }

    console.log('-----------------------------------\n');
    console.log('Login Credentials:');
    console.log('Student: kiro@gmail.com / kiro@123');
    console.log('Alumni: alumni1@test.com / password123');
    console.log('Admin: admin1@test.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

debugUsers();
