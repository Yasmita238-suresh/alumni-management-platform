require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./server/models/User');

async function testLogin() {
  try {
    console.log('Testing Login Functionality\n');
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB\n');

    // Test credentials
    const testCredentials = [
      { email: 'kiro@gmail.com', password: 'kiro@123', role: 'Student' },
      { email: 'alumni1@test.com', password: 'password123', role: 'Alumni' },
      { email: 'admin1@test.com', password: 'password123', role: 'Admin' }
    ];

    console.log('Testing login for all test accounts:\n');

    for (const cred of testCredentials) {
      console.log('-----------------------------------');
      console.log(`Testing ${cred.role}: ${cred.email}`);
      
      // Find user
      const user = await User.findOne({ email: cred.email });
      
      if (!user) {
        console.log('❌ User not found in database');
        console.log('   Run: node create-test-users.js\n');
        continue;
      }

      console.log('✓ User found in database');
      console.log('  Username:', user.username);
      console.log('  Role:', user.role);
      console.log('  Is Active:', user.isActive);
      
      // Test password
      const isMatch = await bcrypt.compare(cred.password, user.password);
      
      if (isMatch) {
        console.log(`✓ Password "${cred.password}" is CORRECT`);
        console.log('✅ LOGIN WOULD SUCCEED\n');
      } else {
        console.log(`❌ Password "${cred.password}" is INCORRECT`);
        console.log('⚠️  LOGIN WOULD FAIL');
        console.log('   Run: node create-test-users.js to fix\n');
      }
    }

    console.log('-----------------------------------');
    console.log('\nTest Complete!');
    console.log('\nIf all tests passed, you can login with:');
    console.log('Student: kiro@gmail.com / kiro@123');
    console.log('Alumni: alumni1@test.com / password123');
    console.log('Admin: admin1@test.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

testLogin();
