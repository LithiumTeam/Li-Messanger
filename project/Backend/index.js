const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');

const app = express();

app.use(morgan());
app.use(helmet());

app.listen(5500,() => {
	console.log("app is running");
});
