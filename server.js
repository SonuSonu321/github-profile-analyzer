const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', profileRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'GitHub Profile Analyzer API',
    endpoints: {
      analyze: 'POST /api/analyze/:username',
      allProfiles: 'GET /api/profiles',
      singleProfile: 'GET /api/profile/:username'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
