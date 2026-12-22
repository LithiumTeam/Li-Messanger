const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
require('dotenv').config();

const UserRoutes = require('./routes/UserRoutes');

const app = express();

app.use(morgan());
app.use(helmet());
app.use('/api/auth',UserRoutes);

let port = process.env.PORT || 5500;
app.listen(port,() => {
	console.log(`app is running on port ${port}!`);
});
