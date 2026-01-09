/**
 * List all users in database
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

async function listUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const users = await User.find().select('name email role schoolId');
    
    console.log('\n=== Users in Database ===\n');
    if (users.length === 0) {
      console.log('No users found.');
    } else {
      users.forEach((user, i) => {
        console.log(`${i + 1}. ${user.name}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   School ID: ${user.schoolId || 'N/A'}`);
        console.log('');
      });
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

listUsers();
