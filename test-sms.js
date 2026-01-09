#!/usr/bin/env node

/**
 * SMS Broadcast Test Script
 * Tests the complete SMS sending flow
 */

const axios = require('axios');

const API_BASE = 'http://localhost:5001/api';
const TEST_CREDENTIALS = {
  email: 'admin@sms.com',
  password: 'admin123'
};

let authToken = '';

async function login() {
  try {
    const response = await axios.post(`${API_BASE}/auth/login`, TEST_CREDENTIALS);
    authToken = response.data.token;
    console.log('✅ Login successful');
    return true;
  } catch (error) {
    console.error('❌ Login failed:', error.response?.data?.message || error.message);
    return false;
  }
}

async function createTestGroup() {
  try {
    const response = await axios.post(`${API_BASE}/groups`, {
      name: 'Test SMS Group',
      description: 'Automated test group for SMS broadcasting'
    }, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    console.log('✅ Test group created:', response.data.name);
    return response.data._id;
  } catch (error) {
    if (error.response?.status === 400 && error.response.data.message.includes('duplicate')) {
      // Group already exists, fetch it
      const groups = await axios.get(`${API_BASE}/groups`, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      const existingGroup = groups.data.find(g => g.name === 'Test SMS Group');
      if (existingGroup) {
        console.log('✅ Using existing test group:', existingGroup.name);
        return existingGroup._id;
      }
    }
    console.error('❌ Failed to create test group:', error.response?.data?.message || error.message);
    return null;
  }
}

async function createTestContacts(groupId) {
  const testContacts = [
    { name: 'Test User 1', phone_number: '+1234567890', group_ids: [groupId] },
    { name: 'Test User 2', phone_number: '+1234567891', group_ids: [groupId] }
  ];

  const createdContacts = [];
  
  for (const contact of testContacts) {
    try {
      const response = await axios.post(`${API_BASE}/contacts`, contact, {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      createdContacts.push(response.data);
      console.log('✅ Test contact created:', contact.name);
    } catch (error) {
      if (error.response?.status === 400 && error.response.data.message.includes('duplicate')) {
        console.log('✅ Test contact already exists:', contact.name);
      } else {
        console.error('❌ Failed to create contact:', contact.name, error.response?.data?.message);
      }
    }
  }
  
  return createdContacts;
}

async function sendTestSMS(groupId) {
  try {
    const message = {
      content: 'This is a test SMS message from the SMS Broadcast Platform! 📱✨',
      groupIds: [groupId]
    };

    const response = await axios.post(`${API_BASE}/messages/send`, message, {
      headers: { Authorization: `Bearer ${authToken}` }
    });

    console.log('✅ SMS sent successfully!');
    console.log(`   Recipients: ${response.data.recipientCount}`);
    console.log(`   Delivered: ${response.data.deliveredCount}`);
    console.log(`   Failed: ${response.data.failedCount}`);
    
    return response.data.messageId;
  } catch (error) {
    console.error('❌ Failed to send SMS:', error.response?.data?.message || error.message);
    return null;
  }
}

async function checkMessageStatus(messageId) {
  try {
    const response = await axios.get(`${API_BASE}/messages/${messageId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });

    console.log('✅ Message status check:');
    console.log(`   Status: ${response.data.status}`);
    console.log(`   Content: ${response.data.content}`);
    console.log(`   Logs: ${response.data.logs?.length || 0} entries`);
    
    if (response.data.logs) {
      response.data.logs.forEach((log, index) => {
        console.log(`   Log ${index + 1}: ${log.phoneNumber} - ${log.status}`);
      });
    }
  } catch (error) {
    console.error('❌ Failed to check message status:', error.response?.data?.message || error.message);
  }
}

async function getDashboardStats() {
  try {
    const response = await axios.get(`${API_BASE}/dashboard/stats`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });

    console.log('✅ Dashboard statistics:');
    console.log(`   Total Contacts: ${response.data.totalContacts}`);
    console.log(`   Total Groups: ${response.data.totalGroups}`);
    console.log(`   Total Messages: ${response.data.totalMessages}`);
    console.log(`   SMS This Month: ${response.data.smsThisMonth}`);
  } catch (error) {
    console.error('❌ Failed to get dashboard stats:', error.response?.data?.message || error.message);
  }
}

async function runTest() {
  console.log('🧪 Starting SMS Broadcast Platform Test\n');

  // Step 1: Login
  console.log('1. Testing authentication...');
  if (!(await login())) {
    console.log('❌ Test failed at login step');
    return;
  }

  // Step 2: Create test group
  console.log('\n2. Creating test group...');
  const groupId = await createTestGroup();
  if (!groupId) {
    console.log('❌ Test failed at group creation step');
    return;
  }

  // Step 3: Create test contacts
  console.log('\n3. Creating test contacts...');
  await createTestContacts(groupId);

  // Step 4: Send test SMS
  console.log('\n4. Sending test SMS...');
  const messageId = await sendTestSMS(groupId);
  if (!messageId) {
    console.log('❌ Test failed at SMS sending step');
    return;
  }

  // Step 5: Check message status
  console.log('\n5. Checking message status...');
  await checkMessageStatus(messageId);

  // Step 6: Get dashboard stats
  console.log('\n6. Getting dashboard statistics...');
  await getDashboardStats();

  console.log('\n🎉 SMS Broadcast Platform test completed successfully!');
  console.log('\n📝 Next steps:');
  console.log('   1. Open http://localhost:3000 in your browser');
  console.log('   2. Login with admin@sms.com / admin123');
  console.log('   3. Navigate through the interface to see your test data');
  console.log('   4. Check the Logs section to see the sent message');
}

// Run the test
runTest().catch(error => {
  console.error('❌ Test script error:', error.message);
  process.exit(1);
});