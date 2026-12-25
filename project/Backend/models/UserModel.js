const pool = require('../utils/DBUtils');

class UserModel{
    async GetUserByEmail(email){
        try{
            const res = await pool.query(`SELECT * FROM user WHERE email = ?`,[email]);
            let data = res[0];

            return {"result":data};

        }catch(err){
            console.log(`Error In User DB GetUserByEmail : ${err}`);
            return {"error":"there was a error"};
        }
    }

    async GetUserById(id){
	try{
            const res = await pool.query(`SELECT * FROM user WHERE id = ?`,[id]);
            let data = res[0];

            return {"result":data};

        }catch(err){
            console.log(`Error In User DB GetUserByEmail : ${err}`);
            return {"error":"there was a error"};
        }

    }

    async InsertUser(name,username,email,password){
        try{
            const [res] = await pool.query(`INSERT INTO user (name,username,email,password) VALUES (?,?,?,?)`,[name,username,email,password]);

            return {"result":"success","user_id":res.insertId};

        }catch(err){
            console.log(`Error In User DB InsertUser : ${err}`);
            return {"error":"there was a error"};
        }
    }

    async SetPassword(password,id){
        try{
            const res = await pool.query(`UPDATE user
                                          SET password = ?
                                          WHERE id = ?; `,[password,id]);

            return {"result":"success"};

        }catch(err){
            console.log(`Error In User DB InsertUser : ${err}`);
            return {"error":"there was a error"}; 
        }
    }
}

module.exports = UserModel;
