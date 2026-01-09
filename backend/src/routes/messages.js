const express = require('express');
const { body } = require('express-validator');
const Message = require('../models/supabase/Message');
const Contact = require('../models/supabase/Contact');
const SmsLog = require('../models/supabase/SmsLog');
const { authenticate } = require('../middleware/auth');
const validate = require('../middleware/validate');
const smsService = require('../services/smsService');

const router = express.Router();

router.use(authenticate);

// Get recipient count
router.get('/recipient-count', async (req, res) => {
  try {
    const { groupIds } = req.query;
    
    if (groupIds) {
      const groupIdArray = groupIds.split(',');
      const count = await Contact.countByGroupIds(groupIdArray);
      res.json({ count });
    } else {
      const count = await Contact.countByGroupIds([]);
      res.json({ count });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Send SMS
router.post('/send', [
  body('content').trim().notEmpty().isLength({ max: 480 }),
  body('groupIds').isArray().optional()
], validate, async (req, res) => {
  try {
    const { content, groupIds } = req.body;

    let contacts;
    if (groupIds?.length) {
      contacts = await Contact.findByGroupIds(groupIds);
    } else {
      contacts = await Contact.findAll();
    }
    
    if (contacts.length === 0) {
      return res.status(400).json({ message: 'No recipients found' });
    }

    const message = await Message.create({
      content,
      group_ids: groupIds || [],
      recipient_count: contacts.length,
      delivered_count: 0,
      failed_count: 0,
      pending_count: contacts.length,
      status: 'pending'
    });

    // Send SMS to all recipients
    let deliveredCount = 0;
    let failedCount = 0;

    for (const contact of contacts) {
      const result = await smsService.sendSms(contact.phone_number, content);
      
      await SmsLog.create({
        message_id: message.id,
        contact_id: contact.id,
        phone_number: contact.phone_number,
        content,
        status: result.success ? 'delivered' : 'failed',
        gateway: smsService.getMode().toLowerCase(),
        error_message: result.error
      });

      if (result.success) deliveredCount++;
      else failedCount++;
    }

    // Update message status
    const updatedMessage = await Message.updateById(message.id, {
      delivered_count: deliveredCount,
      failed_count: failedCount,
      pending_count: 0,
      status: deliveredCount === contacts.length ? 'delivered' : 
               deliveredCount > 0 ? 'partial' : 'failed'
    });

    res.json({ 
      message: 'Message sent successfully',
      messageId: message.id,
      recipientCount: contacts.length,
      deliveredCount,
      failedCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all messages
router.get('/', async (req, res) => {
  try {
    const filters = {};
    if (req.query.status) filters.status = req.query.status;

    const messages = await Message.findAll(filters);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single message
router.get('/:id', async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    
    if (!message) return res.status(404).json({ message: 'Message not found' });
    
    const logs = await SmsLog.findByMessageId(req.params.id);
    
    res.json({ ...message, logs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
