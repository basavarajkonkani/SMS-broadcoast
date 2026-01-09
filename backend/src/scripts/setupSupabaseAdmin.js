require('dotenv').config();
const User = require('../models/supabase/User');

async function setupSupabaseAdmin() {
  try {
    console.log('Setting up Supabase admin user...');

    // Check if admin exists
    const existingAdmin = await User.findByEmail('admin@sms.com');
    if (existingAdmin) {
      console.log('✅ Admin user already exists');
      console.log('Email: admin@sms.com');
      console.log('Password: admin123');
      return;
    }

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@sms.com',
      password: 'admin123',
      role: 'admin'
    });

    console.log('✅ Supabase admin user created successfully!');
    console.log('Email: admin@sms.com');
    console.log('Password: admin123');
    console.log('\n⚠️  Please change the password after first login!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

setupSupabaseAdmin();