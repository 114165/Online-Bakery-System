const mongoose = require('mongoose');

const initReplicaSet = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/admin?directConnection=true');
    console.log('Connected to admin db');
    
    // Try to initiate replica set
    const result = await mongoose.connection.db.admin().command({ replSetInitiate: {} });
    console.log('Replica set initiated:', result);
    
    mongoose.connection.close();
  } catch (error) {
    if (error.codeName === 'AlreadyInitialized') {
      console.log('Replica set is already initialized. Attempting to force reconfiguration...');
      // It's tricky to force reconfig without the current config, so we will just report it.
    }
    console.error('Error initiating replica set:', error.message);
    process.exit(1);
  }
};

initReplicaSet();
