const express = require('express');
const Contact = require('../models/supabase/Contact');
const Group = require('../models/supabase/Group');
const Message = require('../models/supabase/Message');
const SmsLog = require('../models/supabase/SmsLog');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/stats', async (req, res) => {
  try {
    // Get basic counts
    const contacts = await Contact.findAll();
    const groups = await Group.findAll();
    const messageStats = await Message.getStats();
    
    const totalContacts = contacts.length;
    const totalGroups = groups.length;
    
    res.json({
      totalContacts,
      totalGroups,
      totalMessages: messageStats.totalMessages,
      smsThisMonth: messageStats.smsThisMonth,
      smsStats: { delivered: 0, pending: 0, failed: 0 },
      recentMessages: []
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
