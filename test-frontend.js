// Test script to verify frontend API calls
const axios = require('axios');

const API_BASE = 'http://localhost:5001/api';
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTVmN2MwNDQ0NzBiY2FjNmY0YjYyOGYiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3Njc4Njg5ODMsImV4cCI6MTc2ODQ3Mzc4M30.kq0bJP_Evs5MRTOYI_zzhKt_P68g7jDSJr0xX4TRTtM';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

async function testAPIs() {
  try {
    console.log('Testing Groups API...');
    const groups = await api.get('/groups');
    console.log('Groups:', groups.data);

    console.log('\nTesting Recipient Count API...');
    const groupIds = groups.data.map(g => g._id).join(',');
    const count = await api.get(`/messages/recipient-count?groupIds=${groupIds}`);
    console.log('Recipient Count:', count.data);

    console.log('\nTesting Send SMS API...');
    const sendResult = await api.post('/messages/send', {
      content: 'Test message from script',
      groupIds: groups.data.map(g => g._id)
    });
    console.log('Send Result:', sendResult.data);

    console.log('\nTesting Messages API...');
    const messages = await api.get('/messages');
    console.log('Messages:', messages.data.length, 'messages found');

  } catch (error) {
    console.error('API Error:', error.response?.data || error.message);
  }
}

testAPIs();