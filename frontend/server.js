const express = require('express');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;
// When running in Docker Compose, use the backend service name:
const BACKEND_URL = process.env.BACKEND_URL

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Proxy endpoint: receives form data from browser and forwards to Flask backend
app.post('/api/submit', async (req, res) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/submit`, req.body);
    return res.status(response.status).json(response.data);
  } catch (err) {
    console.error('Error forwarding to backend:', err?.response?.data || err.message);
    return res.status(500).json({ error: 'Failed to submit to backend', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Frontend listening on port ${PORT}. Backend proxy target: ${BACKEND_URL}`);
});
