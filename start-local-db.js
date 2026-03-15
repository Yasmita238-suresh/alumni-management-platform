const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting local MongoDB setup...');

// Check if MongoDB is installed
const isWindows = process.platform === 'win32';
const mongoCommand = isWindows ? 'mongod.exe' : 'mongod';

console.log('Checking for MongoDB installation...');

// Try to start MongoDB
const mongod = spawn(mongoCommand, ['--dbpath', './data', '--port', '27017'], {
  stdio: 'inherit'
});

mongod.on('error', (err) => {
  console.log('❌ MongoDB not found. Please install MongoDB Community Server:');
  console.log('📥 Download: https://www.mongodb.com/try/download/community');
  console.log('');
  console.log('🐳 Or use Docker:');
  console.log('   docker run -d -p 27017:27017 --name mongodb mongo:latest');
  console.log('');
  console.log('💡 Or keep using MongoDB Atlas (fix IP whitelist):');
  console.log('   1. Go to https://cloud.mongodb.com/');
  console.log('   2. Network Access → Add IP Address → Allow Access from Anywhere');
});

mongod.on('close', (code) => {
  console.log(`MongoDB process exited with code ${code}`);
});

console.log('MongoDB should be starting on port 27017...');
console.log('Press Ctrl+C to stop');