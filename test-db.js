require('dotenv').config();
const mongoose = require('mongoose');

const testConnection = async () => {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected successfully!');
    
    // Create a test collection
    const testCollection = mongoose.connection.db.collection('test');
    await testCollection.insertOne({ 
      message: 'Test data from Node.js',
      timestamp: new Date()
    });
    console.log('✅ Test data inserted!');
    
    // Verify data exists
    const data = await testCollection.findOne({});
    console.log('✅ Retrieved data:', data);
    
    console.log('\nNow check MongoDB Atlas → Database → Browse Collections');
    console.log('You should see "storage_management" database with "test" collection');
    
    await mongoose.connection.close();
    console.log('\n✅ Connection closed');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

testConnection();
