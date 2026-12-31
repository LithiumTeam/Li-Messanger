const express = require('express');
const ChatHandler = require('../handlers/ChatHandler');
const auth = require('../middleware/auth');


const chat_handler = new ChatHandler();
const Router = express.Router();


Router.get('/get_conversations',auth,chat_handler.GetConversations);

Router.post('/get_messages',auth,chat_handler.GetMessages);

Router.post('/insert_conversation',auth,chat_handler.InsertConversation);

Router.delete('/delete_message',auth,chat_handler.DeleteMessage);

Router.put('/edit_message',auth ,chat_handler.EditMessage);

module.exports = Router;
