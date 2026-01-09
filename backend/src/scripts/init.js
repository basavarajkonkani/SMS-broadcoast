/**
 * Production Initialization Script
 * Creates the initial super admin user for first-time setup
 * Run once: node src/scripts/init.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const readline = require('readline');
const User = require('../models/User');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function init() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ Connected to MongoDB\n');

    // Check if super admin already exists
    const existingAdmin = await User.findOne({ role: 'super_admin' });
    if (existingAdmin) {
      console.log('⚠️  Super admin already exists!');
      console.log(`Email: ${existingAdmin.email}\n`);
      const overwrite = await question('Do you want to create another super admin? (yes/no): ');
      if (overwrite.toLowerCase() !== 'yes') {
        console.log('Initialization cancelled.');
        process.exit(0);
      }
    }

    console.log('=== Create Super Admin ===\n');
    const name = await question('Name: ');
    const email = await question('Email: ');
    const password = await question('Password: ');

    if (!name || !email || !password) {
      console.log('\n❌ All fields are required!');
      process.exit(1);
    }

    const admin = await User.create({
      name,
      email,
      password,
      role: 'super_admin'
    });

    console.log('\n✅ Super admin created successfully!\n');
    console.log('Login credentials:');
    console.log('-------------------');
    console.log(`Email: ${admin.email}`);
    console.log(`Password: ${password}`);
    console.log('\nYou can now log in to the application.\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

init();
