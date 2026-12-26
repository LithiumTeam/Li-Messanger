const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const cookie_parser = require('cookie-parser');
require('dotenv').config();

const UserRoutes = require('./routes/UserRoutes');

const app = express();

app.use(express.json());
app.use(cookie_parser());
app.use(cors({
	origin: 'http://localhost:5173',
	credentials: true
}));
app.use(morgan());
app.use(helmet());

app.use('/api/auth',UserRoutes);

let port = process.env.PORT || 5500;
app.listen(port,() => {
	console.log(`app is running on port ${port}!`);
});
