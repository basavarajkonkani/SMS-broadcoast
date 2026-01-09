const express = require('express');
const router = express.Router();
const Group = require('../models/supabase/Group');
const Contact = require('../models/supabase/Contact');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

// Get all groups
router.get('/', async (req, res) => {
  try {
    const groups = await Group.findAll();
    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single group with contacts
router.get('/:id', async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });
    
    const contacts = await Contact.findByGroupIds([req.params.id]);
    res.json({ ...group, contacts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create group
router.post('/', async (req, res) => {
  try {
    const group = await Group.create(req.body);
    res.status(201).json(group);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update group
router.put('/:id', async (req, res) => {
  try {
    const group = await Group.updateById(req.params.id, req.body);
    if (!group) return res.status(404).json({ message: 'Group not found' });
    res.json(group);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete group
router.delete('/:id', async (req, res) => {
  try {
    const group = await Group.deleteById(req.params.id);
    if (!group) return res.status(404).json({ message: 'Group not found' });
    res.json({ message: 'Group deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
