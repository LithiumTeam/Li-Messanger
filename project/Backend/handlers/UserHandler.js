const UserModel = require('../models/UserModel');
const Joi = require('joi');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const user_model = new UserModel();

class UserHandler{
    async Auth(req,res){
        try{
            res.send('test');

        }catch(err){
            console.log(`Error In User Handler Auth : ${err}`);
            res.status(500).send({'error':'there was a error'});
        }
    }
    
    async SetPassword(req,res){
        try{
            res.send('test');
            
        }catch(err){
            console.log(`Error In User Handler SetPassword : ${err}`);
            res.status(500).send({'error':'there was a error'});
        }
    }

    async Profile(req,res){
        try{
            res.send('test');
        }catch(err){
            console.log(`Error In User Handler Profile : ${err}`);
            res.status(500).send({'error':'there was a error'});
        }
    }
}

module.exports = UserHandler;