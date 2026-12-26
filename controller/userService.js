const mongoose = require('mongoose');
const user = require('../model/users');
const bcrypt = require('bcrypt');

// create a new user
const createUser = async (req, res) => {
  try {
    const { username, email, phone, gender, password } = req.body;
    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    const existingPhone = await user.findOne({ phone });
    if (existingPhone) {
      return res.status(400).json({ message: 'Phone number already exists' });
    }
    const existingUsername = await user.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Hash the password before saving it to the database
    const hashedPassword = await bcrypt.hash(password, 3);

    //create a new user instance and save it to the database
    const newUser = new user({ username, email, phone, gender, password: hashedPassword });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//create user login function
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await user.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    //compare the hashed password with the password provided by the user
    const isPasswordValid = await bcrypt.compare(password, existingUser.hashedPassword);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    res.status(200).json({ message: 'Login successful' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
//update username function
const updateUsername = async (req, res) => {
  try {
    const { email, username } = req.body;
    const existingUser = await user.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: 'User not found' });
    }
    existingUser.username = username;
    await existingUser.save();
    res.status(200).json({ message: 'Username updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { 
    createUser, 
    loginUser,
    updateUsername
 };