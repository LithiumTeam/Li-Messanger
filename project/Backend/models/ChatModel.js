const pool = require('../utils/DBUtils')

class ChatModel{
	async GetConversations(user_id){
		try{
			let res = await pool.query(`SELECT * FROM conversations WHERE user_one_id = ? OR user_two_id = ?`,[user_id,user_id]);

			let data = res[0];

			return {"result":data};
		}
		catch(err){
			console.log(`Error in ChatModel GetConversations : ${err}`);
			return {"error":"there was a error"};
		}
	}

	async InsertConversation(FirstID,SecondID){
		try{
			let [res] = await pool.query(`INSERT INTO conversations (user_one_id,user_two_id) VALUES (?,?) `,[FirstID,SecondID]);

			return {"result" : res};
		}
		catch(err){
			console.log(`Error in ChatModel InsertConversation : ${err}`);
			return {"error":"there was a error"};
		}
	}

	async GetMessages(user_id,conversation_id){
		try{
			let res = await pool.query(`SELECT * FROM messages WHERE sender_id = ? AND conversation_id = ?`,[user_id,conversation_id]);

			let data = res[0];

			return {"result":data};
		}
		catch(err){
			console.log(`Error in ChatModel GetMessages : ${err}`);
			return {"error":"there was a error"};
		}
	}

	async DeleteMessage(id,sender_id){
		try{
			let [res] = await pool.query(`DELETE FROM messages WHERE id = ? AND sender_id = ?`,[id,sender_id]);

			return {"result":res};
		}
		catch(err){
			console.log(`Error in ChatModel DeleteMessage : ${err}`);
			return {"error":"there was a error"};
		}
	}

	async EditMessage(content,id,sender_id){
		try{
			let [res] = await pool.query(`UPDATE messages SET content=? WHERE id = ? AND sender_id = ?`,[content,id,sender_id]);

			return {"result":res};
		}
		catch(err){
			console.log(`Error in ChatModel EditMessage : ${err}`);
			return {"error":"there was a error"};
		}

	}
}

module.exports = ChatModel;
