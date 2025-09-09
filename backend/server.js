const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const contactRoutes = require('./routes/contact');
const uploadRoutes = require('./routes/upload');
const paymentRoutes = require('./routes/payment');
const assessmentRoutes = require('./routes/assessment');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/contact', contactRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/assessment', assessmentRoutes);

app.get('/', (req, res) => res.send('SKYLIN GLOBAL WORKFORCE API RUNNING'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
