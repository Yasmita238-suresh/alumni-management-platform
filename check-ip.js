const https = require('https');

console.log('Checking your current IP address...');

https.get('https://api.ipify.org?format=text', (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Your current IP address is:', data);
    console.log('\nNow go to MongoDB Atlas and add this IP to your whitelist:');
    console.log('1. Go to https://cloud.mongodb.com/');
    console.log('2. Select your cluster');
    console.log('3. Click "Network Access"');
    console.log('4. Click "Add IP Address"');
    console.log('5. Add this IP:', data);
    console.log('6. Or click "Allow Access from Anywhere" for easier development');
  });
}).on('error', (err) => {
  console.log('Error:', err.message);
});