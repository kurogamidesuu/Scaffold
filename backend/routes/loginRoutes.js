const express = require('express');
const User = require('../models/user.model.js');
const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, pasword } = await req.body;

  try {
    const user = await User.findOne({email: email});
    if(!user) {
      console.log('Could not find user');
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({error: e, message: 'Server error'});
  }

  console.log(email, pasword);
});

module.exports = router;