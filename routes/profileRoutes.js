const express = require('express');
const router = express.Router();
const githubService = require('../services/githubService');
const databaseService = require('../services/databaseService');

// Analyze and store a GitHub profile
router.post('/analyze/:username', async (req, res) => {
  try {
    const { username } = req.params;
    
    const profileData = await githubService.analyzeProfile(username);
    await databaseService.saveProfile(profileData);
    
    const savedProfile = await databaseService.getProfileByUsername(username);
    
    res.status(200).json({
      success: true,
      message: 'Profile analyzed and stored successfully',
      data: savedProfile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all analyzed profiles
router.get('/profiles', async (req, res) => {
  try {
    const profiles = await databaseService.getAllProfiles();
    
    res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get a single profile by username
router.get('/profile/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const profile = await databaseService.getProfileByUsername(username);
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found in database'
      });
    }
    
    res.status(200).json({
      success: true,
      data: profile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
