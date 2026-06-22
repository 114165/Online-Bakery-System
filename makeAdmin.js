const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sweet_crumbs_bakery?directConnection=true';

const makeAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    
    // Email aap yahan change kar sakte hain
    const emailToMakeAdmin = process.argv[2]; 

    if (!emailToMakeAdmin) {
      console.log('❌ Error: Please provide an email address.');
      console.log('Example: node makeAdmin.js your@email.com');
      process.exit(1);
    }

    const user = await User.findOne({ email: emailToMakeAdmin });

    if (user) {
      user.role = 'admin';
      await user.save();
      console.log(`✅ Success! User ${user.name} (${user.email}) is now an ADMIN.`);
    } else {
      console.log(`❌ Error: User with email ${emailToMakeAdmin} not found in database.`);
      console.log('Pehle website par jaa kar Sign Up karein!');
    }

    mongoose.connection.close();
  } catch (error) {
    console.error('Database Error:', error);
    process.exit(1);
  }
};

makeAdmin();
