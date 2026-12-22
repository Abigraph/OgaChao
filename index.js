//give me the entry point for the application
const express = require('express');
const connectDB = require('./config/database');
const userRoutes = require('./routes/userRoute');
require('dotenv').config();

//connect to the database
connectDB();

//middleware
const app = express();
app.use(express.json());

//routes
app.use('/api/users', userRoutes);

//start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});