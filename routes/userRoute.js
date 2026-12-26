const express = require('express');
const router = express.Router();
const { createUser, loginUser, updateUsername } = require('../controller/userService');

router.post('/register', createUser);
router.post('/login', loginUser);
router.put('/updateusername', updateUsername);

module.exports = router;