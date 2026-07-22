require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');

// Get arguments from terminal
const newUsername = process.argv[2];
const newPassword = process.argv[3];

if (!newUsername || !newPassword) {
    console.log('❌ Error: You must provide a username and password.');
    console.log('➡️ Usage: node reset-admin.js <your_username> <your_password>');
    process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    // 1. Delete the old admin out of the database
    await Admin.deleteMany({});
    
    // 2. Encrypt the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    // 3. Save the new admin to the database
    await Admin.create({ username: newUsername, password: hashedPassword });
    
    console.log(`\n✅ SUCCESS! Your dashboard login has been updated.`);
    console.log(`   New Username: ${newUsername}`);
    console.log(`   New Password: ${newPassword}\n`);
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ DB Error:', err);
    process.exit(1);
  });
