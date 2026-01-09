/**
 * Add teacher user
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const School = require('../models/School');

async function addTeacher() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Get the school
    const school = await School.findOne();
    if (!school) {
      console.log('❌ No school found. Please create a school first.');
      process.exit(1);
    }

    // Check if teacher already exists
    const existing = await User.findOne({ email: 'teacher@school.com' });
    if (existing) {
      console.log('⚠️  Teacher already exists!');
      console.log('Email: teacher@school.com');
      process.exit(0);
    }

    // Create teacher
    const teacher = await User.create({
      name: 'John Teacher',
      email: 'teacher@school.com',
      password: 'password123',
      role: 'teacher',
      schoolId: school._id,
      assignedClasses: []
    });

    console.log('\n✅ Teacher created successfully!\n');
    console.log('Email: teacher@school.com');
    console.log('Password: password123');
    console.log('\nYou can now login.\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addTeacher();
