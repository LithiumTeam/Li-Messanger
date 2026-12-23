const UserModel = require('../models/UserModel');
const Joi = require('joi');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const uuid = require('uuid');
require('dotenv').config();

const user_model = new UserModel();

class UserHandler{
    async Auth(req,res){
        try{
		const schema = {
			email:Joi.string().email().max(200).required(),
			password:Joi.string().min(6).max(200)
		}
		let validate_data = Joi.object(schema).validate(req.body);

		if(validate_data.error){
			res.status(400).send({error:validate_data.error.message});
		}else{
			let check_email = await user_model.GetUserByEmail(req.body.email);

			if(check_email.error){
            			res.status(500).send({'error':'there was a error'});
			}
			else{

				if(check_email.result.length == 0){
					let create_user = await user_model.InsertUser('user',`user${uuid.v4()}`,req.body.email);
					if(create_user.error){
            					res.status(500).send({'error':'there was a error'});
					}else{
						const token = jwt.sign({
							id: create_user.data.InsertId
						}, process.env.SECRET_KEY, { expiresIn: '1h' });

						res.cookie("token", token, {
							  httpOnly: true,
							  secure: true,
							  sameSite: "lax",
							  maxAge: 60 * 60 * 1000
						});
						
						res.send({status:"success"});
					}
				}
				else{
					if(!req.body.password){
						res.status(400).send({"error":"the password is blank"});
					}
					let validate_pass = await bcrypt.compare(req.body.password, check_email.result[0].password);
					if(!validate_pass){
						res.status(400).send({"error":"password is not valid"});

					}
					else{
						const token = jwt.sign({
							id: check_email.result[0].id
						}, process.env.SECRET_KEY, { expiresIn: '1h' });

						res.cookie("token", token, {
							  httpOnly: true,
							  secure: true,
							  sameSite: "lax",
							  maxAge: 60 * 60 * 1000
						});
						
						res.send({status:"success"});

					}
				}
			}

		}

        }catch(err){
            console.log(`Error In User Handler Auth : ${err}`);
            res.status(500).send({'error':'there was a error'});
        }
    }
    
    async SetPassword(req,res){
        try{
		const schema = {
			last_password : Joi.string(),
			new_password : Joi.string().min(6).max(200).required()
		}

		let validate_data = Joi.object(schema).validate(req.body);

		if(validate_data.error){
			res.status(400).send({error:validate_data.error.message});
		}
		else{
			let get_user = await user_model.GetUserById(req.userData.id);

			if(get_user.error){
				res.status(500).send({'error':'there was a error'});
			}
			else{
				if(!get_user.result[0].password){
					let new_pass = await bcrypt.hash(req.body.new_password,10);

					let set_pass = await user_model.SetPassword(new_pass,req.userData.id);

					if(set_pass.error){
            					res.status(500).send({'error':'there was a error'});
					}else{
						res.send({'status':'success'});
					}
				}else{
					let validate_pass = await bcrypt.compare(req.body.last_password,get_user.result[0].password);
					if(!validate_pass){
						res.status(400).send({"error":"your last password is not valid"});
					}else{
						let new_pass = await bcrypt.hash(req.body.new_password,10);
	
						let set_pass = await user_model.SetPassword(new_pass,req.userData.id);
						res.send({"status":"success"});
					}
				}

			}

		}


        }catch(err){
            console.log(`Error In User Handler SetPassword : ${err}`);
            res.status(500).send({'error':'there was a error'});
        }
    }

    async Profile(req,res){
        try{
		console.log(req.userData)
		let user = await user_model.GetUserById(req.userData.id);
		if (user.error) {
   			res.status(500).send('there was a error');
   		} else {
       			if (user.length == 0) {
    			    return res.send({ error: 'the user was not found' });
      			} 

			else {
			  let data_send = { id: user.result[0].id, name: user.result[0].name, email: user.result[0].email, date_joined: user.result[0].date_joined };
			  res.send(data_send);
			}
		}
        }catch(err){
            console.log(`Error In User Handler Profile : ${err}`);
            res.status(500).send({'error':'there was a error'});
        }
    }

    async LogOut(req, res) {
	try {
		res.clearCookie('token', {
			httpOnly: true,
			secure: true,
			sameSite: 'lax'
		});
		res.send({ status: 'succses' });
	} catch (er) {
		console.log(er)
		return res.status(500).send({ error: 'there was a error' });
	}
    }
}

module.exports = UserHandler;
