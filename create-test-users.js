require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./server/models/User');

async function createTestUsers() {
  try {
    console.log('Connecting to MongoDB...');
    console.log('MongoDB URI:', process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB\n');

    // Check if users already exist
    const existingStudent = await User.findOne({ email: 'kiro@gmail.com' });
    const existingAlumni = await User.findOne({ email: 'alumni1@test.com' });
    const existingAdmin = await User.findOne({ email: 'admin1@test.com' });

    if (existingStudent || existingAlumni || existingAdmin) {
      console.log('⚠️  Some users already exist. Deleting old users...');
      await User.deleteMany({ 
        email: { $in: ['kiro@gmail.com', 'alumni1@test.com', 'admin1@test.com'] } 
      });
      console.log('✓ Old users deleted\n');
    }

    // Create Student
    console.log('Creating Student user...');
    const studentPassword = await bcrypt.hash('kiro@123', 10);
    const student = new User({
      username: 'kiro',
      email: 'kiro@gmail.com',
      password: studentPassword,
      role: 'Student',
      isActive: true
    });
    await student.save();
    console.log('✓ Created Student: kiro@gmail.com / kiro@123');

    // Create Alumni
    console.log('Creating Alumni user...');
    const alumniPassword = await bcrypt.hash('password123', 10);
    const alumni = new User({
      username: 'alumni1',
      email: 'alumni1@test.com',
      password: alumniPassword,
      role: 'Alumni',
      isActive: true
    });
    await alumni.save();
    console.log('✓ Created Alumni: alumni1@test.com / password123');

    // Create Admin
    console.log('Creating Admin user...');
    const adminPassword = await bcrypt.hash('password123', 10);
    const admin = new User({
      username: 'admin1',
      email: 'admin1@test.com',
      password: adminPassword,
      role: 'Admin',
      isActive: true
    });
    await admin.save();
    console.log('✓ Created Admin: admin1@test.com / password123');

    console.log('\n✅ All test users created successfully!');
    console.log('\n========================================');
    console.log('LOGIN CREDENTIALS:');
    console.log('========================================');
    console.log('Student: kiro@gmail.com / kiro@123');
    console.log('Alumni: alumni1@test.com / password123');
    console.log('Admin: admin1@test.com / password123');
    console.log('========================================\n');

    // Verify passwords work
    console.log('Verifying passwords...');
    const testStudent = await User.findOne({ email: 'kiro@gmail.com' });
    const passwordMatch = await bcrypt.compare('kiro@123', testStudent.password);
    console.log('Student password verification:', passwordMatch ? '✓ PASS' : '✗ FAIL');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
}

createTestUsers();
