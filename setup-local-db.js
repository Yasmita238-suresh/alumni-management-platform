// Temporary local MongoDB setup
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

async function setupLocalDB() {
  try {
    console.log('Setting up temporary local database...');
    
    // Start in-memory MongoDB
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    
    console.log('Local MongoDB URI:', uri);
    console.log('\nUpdate your .env file with:');
    console.log(`MONGODB_URI=${uri}`);
    
    // Test connection
    await mongoose.connect(uri);
    console.log('✅ Local database connected successfully!');
    
    // Keep it running
    console.log('\nLocal database is running. Press Ctrl+C to stop.');
    
  } catch (error) {
    console.error('❌ Error setting up local database:', error.message);
  }
}

setupLocalDB();