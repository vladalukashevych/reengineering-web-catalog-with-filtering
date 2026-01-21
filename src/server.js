const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const FormController = require('./backend/controllers/FormController');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

/**
 * Routes
 * Logic is delegated to the Controller, keeping the main file clean.
 */
app.post('/submitForm', (req, res) => FormController.submit(req, res));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Architecture: Layered (Controller -> Repository)');
});