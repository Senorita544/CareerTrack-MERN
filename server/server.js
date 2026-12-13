
const express = require('express');
const cors = require('cors');
const dns = require('dns');

// Fix Node.js DNS resolution
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
require('dotenv').config();

const Application = require('./models/Application');

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send('CareerTrack API is running!');
});

// Get all applications
app.get('/api/applications', async (req, res) => {
  try {
    const applications = await Application.find()
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add application
app.post('/api/applications', async (req, res) => {
  try {
    const application = new Application(req.body);
    const savedApplication = await application.save();

    res.status(201).json(savedApplication);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update application
app.put('/api/applications/:id', async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        message: 'Application not found'
      });
    }

    res.json(application);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete application
app.delete('/api/applications/:id', async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        message: 'Application not found'
      });
    }

    res.json({
      message: 'Application deleted successfully'
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Connect MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`CareerTrack server running on port ${PORT}`);
    });
  })
  .catch(error => {
    console.error(
      'MongoDB connection failed:',
      error.message
    );
  });
