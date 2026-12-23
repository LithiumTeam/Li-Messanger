const express = require("express");
const UserHandler = require('../handlers/UserHandler');
const auth = require('../middleware/auth');

const Router = express.Router();
const user_handler = new UserHandler();

Router.post('/auth',user_handler.Auth);

Router.post('/set_password',auth ,user_handler.SetPassword);

Router.get('/profile',auth,user_handler.Profile);

module.exports = Router;
