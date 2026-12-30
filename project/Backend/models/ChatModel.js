const pool = require('../utils/DBUtils')

class ChatModel{
	async GetConversations(){
		try{

		}
		catch(err){
			console.log(`Error in ChatModel GetConversations : ${err}`);
			return {"error":"there was a error"};
		}
	}

	async InsertConversation(){
		try{

		}
		catch(err){
			console.log(`Error in ChatModel InsertConversation : ${err}`);
			return {"error":"there was a error"};
		}
	}

	async GetMessages(){
		try{

		}
		catch(err){
			console.log(`Error in ChatModel GetMessages : ${err}`);
			return {"error":"there was a error"};
		}
	}

	async DeleteMessage(){
		try{

		}
		catch(err){
			console.log(`Error in ChatModel DeleteMessage : ${err}`);
			return {"error":"there was a error"};
		}
	}

	async EditMessage(){
		try{

		}
		catch(err){
			console.log(`Error in ChatModel EditMessage : ${err}`);
			return {"error":"there was a error"};
		}

	}
}

module.exports = ChatModel;
