const express = require('express');
const router = express.Router();
const Contact = require('../models/supabase/Contact');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

// Get all contacts
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.findAll();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single contact
router.get('/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create contact
router.post('/', async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update contact
router.put('/:id', async (req, res) => {
  try {
    const contact = await Contact.updateById(req.params.id, req.body);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json(contact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete contact
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.deleteById(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Bulk import contacts
router.post('/bulk', async (req, res) => {
  try {
    const { contacts } = req.body;
    const created = [];
    for (const contactData of contacts) {
      const contact = await Contact.create(contactData);
      created.push(contact);
    }
    res.status(201).json({ count: created.length, contacts: created });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
