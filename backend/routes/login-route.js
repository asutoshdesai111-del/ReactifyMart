const express = require('express');
const router = express.Router();
const login = require('../models/login-model');
const bcrypt = require('bcrypt');

router.post('/', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await login.findOne({ email: email }); // Use findOne
    if (user) {
      // Assuming you're using bcrypt for password hashing
      const isMatch = await bcrypt.compare(password, user.password); // Correct way to compare hashed passwords
      if(isMatch){
        const response = { // Renamed variable to avoid naming conflict
            userExist : true,
            message : 'Login Successful'
        };
        res.json(response); // Use .json for sending JSON response
      } else {
        res.status(401).json({ // 401 Unauthorized for incorrect credentials
            userExist : true, // User exists but wrong password
            message : 'Invalid password'
        });
      }
    } else {
        res.status(404).json({ // 404 Not Found if no user is found
            userExist : false,
            message : 'Email does not exist, you can proceed with registration'
        });
    }
  } catch (error) {
    console.error('Database query error', error);
    res.status(500).send('An error occurred while checking the email');
  }
});

module.exports = router;
