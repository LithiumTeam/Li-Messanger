const express = require("express");
const UserHandler = require('../handlers/UserHandler');

const Router = express.Router();
const user_handler = new UserHandler();

Router.post('/auth',user_handler.Auth);

Router.post('/set_password',user_handler.SetPassword);

Router.get('/profile',user_handler.Profile);

module.exports = Router;
