const ChatModel = require('../models/ChatModel');
const UserModel = require('../models/UserModel');
const Joi = require('joi');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const uuid = require('uuid');
require('dotenv').config();

const chat_model = new ChatModel();
const user_model = new UserModel();

class ChatHandler{
	async GetConversations(req,res){
		try{
			let conversations = await chat_model.GetConversations(req.userData.id);

			if(conversations.error){
				res.status(500).send({"error":"there was a error"});
			}else{
				res.send({"status":"success","result":conversations.result});
			}
		}
		catch(err){
			console.log(`Error in ChatHandler GetConversations : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}

	async InsertConversation(req,res){
		try{
			const schema = {
				user_id:Joi.number().required()
			}

			const validation = Joi.object(schema).validate(req.body);

			if(validation.error){
				res.status(400).send({"error":validation.error.message});
			}else{
				const check_id = await user_model.GetUserById(req.body.user_id);

				if(check_id.error){
					res.status(500).send({"error":"there was a error"});
				}else if(req.body.user_id == req.userData.id || check_id.result.length == 0 ){
					res.status(400).send({"error":"user_id is not valid"});
				}else{
					const insert_conversation = await chat_model.InsertConversation(req.userData.id,req.body.user_id);
	
					if(insert_conversation.error){
						res.status(500).send({"error":"there was a error"});
					}else{
						res.send({"status":"success"});
					}
				}
			}
		}
		catch(err){
			console.log(`Error in ChatHandler InsertConversation : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}

	async GetMessages(req,res){
		try{
			const schema = {
				chat_id:Joi.number().required()
			}

			let validation = Joi.object(schema).validate(req.body);

			if(validation.error){
				res.status(400).send({"error":validation.error.message});
			}else{
				let get_messages = await chat_model.GetMessages(req.userData.id,req.body.chat_id);

				if(get_messages.error){
					res.status(500).send({"error":"there was a error"});
				}else{
					res.send({"status":"success","result":get_messages});
				}
			}
		}
		catch(err){
			console.log(`Error in ChatHandler GetMessages : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}

	async DeleteMessage(req,res){
		try{
			const schema = {
				message_id:Joi.number().required()
			};

			const validation = Joi.object(schema).validate(req.body);

			if(validation.error){
				res.status(400).send({"error":validation.error.message});
			}else{
				const delete_message = await chat_model.DeleteMessage(req.body.message_id,req.userData.id);

				if(delete_message.error){
					res.status(500).send({"error":"there was a error"});
				}else{
					res.send({"status":"success"});
				}
			}
		}
		catch(err){
			console.log(`Error in ChatHandler DeleteMessage : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}

	async EditMessage(req,res){
		try{
			const schema = {
				message_id:Joi.number().required(),
				new_content:Joi.string().required()
			};

			const validation = Joi.object(schema).validate(req.body);

			if(validation.error){
				res.status(400).send({"error":validation.error.message});
			}else{
				const delete_message = await chat_model.EditMessage(req.body.new_content,req.body.message_id,req.userData.id);

				if(delete_message.error){
					res.status(500).send({"error":"there was a error"});
				}else{
					res.send({"status":"success"});
				}
			}
	
		}
		catch(err){
			console.log(`Error in ChatHandler EditMessage : ${err}`);
			res.status(500).send({"error":"there was a error"});
		}
	}
};

module.exports = ChatHandler;
