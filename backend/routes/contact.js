const express = require('express');
const router = express.Router();

// For demo: In production, save to DB here.
router.post('/', (req, res) => {
  const { name, email, phone, countryOrigin, countryResidence, position, workforceCountry } = req.body;
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Name, email, and phone are required.' });
  }
  // Save logic here (DB, etc.)
  res.json({ success: true, message: 'Contact/Biodata submitted successfully.' });
});

module.exports = router;
