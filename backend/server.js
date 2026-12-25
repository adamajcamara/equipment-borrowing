require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB =require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/items', require('./routes/itemRoutes'));
app.use('/api/reservations', require('./routes/reservationRoutes'));
app.use(require('./middleware/errorHandler'));




app.get('/api/health', (req, res) => {
    res.json({status:'ok'});

});

connectDB()
    .then(() => {
      app.listen(process.env.PORT || 5000, () => {
    console.log('server running on port 5000');
    });
})

.catch((error)  => {
    console.log('Database connection failed:' , error.message);
});