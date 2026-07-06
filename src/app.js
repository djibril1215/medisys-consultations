const express = require('express');
const cors = require('cors');
require('dotenv').config();
const consultationRoutes = require('./routes/consultationRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'MediSys Consultations Service is running' });
});

app.use('/api/consultations', consultationRoutes);

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(`Consultations service running on port ${PORT}`);
});
