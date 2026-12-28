const express = require("express");
const UserHandler = require('../handlers/UserHandler');
const auth = require('../middleware/auth');

const Router = express.Router();
const user_handler = new UserHandler();

Router.post('/auth',user_handler.Auth);

Router.get('/profile',auth,user_handler.Profile);

Router.get('/logout',auth,user_handler.LogOut);

Router.get('/get_user/:id',auth,user_handler.GetProfile);

module.exports = Router;
