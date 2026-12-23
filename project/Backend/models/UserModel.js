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

    async InsertUser(name,username,email){
        try{
            const res = await pool.query(`INSERT INTO user (name,username,email) VALUES (?,?,?)`,[name,username,email]);

            return {"result":"success","data":res};

        }catch(err){
            console.log(`Error In User DB InsertUser : ${err}`);
            return {"error":"there was a error"};
        }
    }

    async SetPassword(password,email){
        try{
            const res = await pool.query(`UPDATE user
                                          SET password = ?
                                          WHERE email = ?; `,[password,email]);

            return {"result":"success"};

        }catch(err){
            console.log(`Error In User DB InsertUser : ${err}`);
            return {"error":"there was a error"}; 
        }
    }
}

module.exports = UserModel;
