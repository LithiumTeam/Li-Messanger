const ChatModel = require('../models/ChatModel');
const Joi = require('joi');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const uuid = require('uuid');
require('dotenv').config();

const chat_model = new ChatModel();

class ChatHandler{
	async GetConversations(req,res){
		try{

		}
		catch(err){
			console.log(`Error in ChatHandler GetConversations : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}

	async InsertConversation(req,res){
		try{

		}
		catch(err){
			console.log(`Error in ChatHandler InsertConversation : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}

	async GetMessages(req,res){
		try{

		}
		catch(err){
			console.log(`Error in ChatHandler GetMessages : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}

	async DeleteMessage(req,res){
		try{

		}
		catch(err){
			console.log(`Error in ChatHandler DeleteMessage : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}

	async EditMessage(req,res){
		try{

		}
		catch(err){
			console.log(`Error in ChatHandler EditMessage : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}
};

module.exports = ChatHandler;
