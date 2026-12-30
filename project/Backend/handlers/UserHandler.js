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
			password:Joi.string().min(6).max(200).required()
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
					let new_pass = await bcrypt.hash(req.body.password,10);
					let create_user = await user_model.InsertUser('user',`user${uuid.v4()}`,req.body.email,new_pass);
					if(create_user.error){
            					res.status(500).send({'error':'there was a error'});
					}else{

						const token = jwt.sign({
							id: create_user.user_id
						}, process.env.SECRET_KEY, { expiresIn: '1d' });

						res.cookie("token", token, {
							  httpOnly: true,
							  secure: true,
							  sameSite: "lax",
							  maxAge: 24 * 60 * 60 * 1000 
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
							id: check_email.result[0].ID
						}, process.env.SECRET_KEY, { expiresIn: '1d' });

						res.cookie("token", token, {
							  httpOnly: true,
							  secure: true,
							  sameSite: "lax",
							  maxAge: 24 * 60 * 60 * 1000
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
    
    async Profile(req,res){
        try{
		let user = await user_model.GetUserById(req.userData.id);
		if (user.error) {
   			res.status(500).send('there was a error');
   		} else {
       			if (user.result.length == 0) {
    			    return res.send({ error: 'the user was not found' });
      			} 

			else {
			  let data_send = { id: user.result[0].ID, name: user.result[0].name, email: user.result[0].email, date_joined: user.result[0].date_joined };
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

    async GetProfile(req,res){
	    try{
		    let id = req.params.id;

		    let get_user = await user_model.GetUserById(id);

		    if(get_user.error){
			    return res.status(500).send({ error: 'there was a error' });
		    }else{
			    if(get_user.result.length == 0){
				    return res.status(400).send({ error: 'no users were found' });
			    }else{
				    let send_data = {id : get_user.result[0].ID , name : get_user.result[0].name,username:get_user.result[0].username, date_joined: get_user.result[0].date_joined}

				    res.send(send_data);
			    }
		    }

	    } catch(er){
		    console.log(er)
		    return res.status(500).send({ error: 'there was a error' });
	    }
    }
}

module.exports = UserHandler;
