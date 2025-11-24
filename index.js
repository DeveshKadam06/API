const express = require('express');
const app = express();
const axios = require('axios');

app.set('view engine', 'ejs');              // Use EJS for templates.
app.use(express.static('public'));           // Serve static files (CSS/images).

// Homepage route
app.get('/', (req, res) => {
  res.render('index');                      // Show homepage (index.ejs)
});

// Animal API route (example: a public animal facts API)
app.get('/animal', async (req, res) => {
  try {
    // Example API: https://catfact.ninja/fact (returns random cat fact)
    const response = await axios.get('https://catfact.ninja/fact');
    res.render('animal', { fact: response.data.fact });
  } catch (error) {
    console.error(error);
    res.render('error', { message: 'Could not fetch animal fact.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
