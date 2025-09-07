const client = require('../helpers/mongodb');
const bcrypt = require('bcrypt');
const conf = require('../config.json');
const jwt = require('jsonwebtoken');
const refreshToken = require('../helpers/refresh-token')
const offsetlimit = require('../helpers/offset-limit');
const { ObjectId, Double, Int32 } = require('mongodb');
const config = require("../config.json");
const errorMsgs = require('../error-msgs.json');
const { error } = require('console');

module.exports = {
    register,
};

async function register(req) {
    try {
        var exists = await client.db('quizDB').collection('users').findOne({ email: req.email.toLowerCase() });

        if (!exists) {

            let pwdHash = await bcrypt.hash(req.password, await bcrypt.genSalt(10));
            req.password = pwdHash;

            var result = await client.db('quizDB').collection('users').insertOne({

                full_name: req.full_name,
                email: req.email.toLowerCase(),
                password: req.password,
            });

            if (result.insertedId) {
                return {
                    message: 'registerd succesfully.',
                };
                
            } else {
                return {
                    error: 'Could not register user.',
                };
            }
        } else {
            return {
                error: 'Cannot register user. User already exists.',
            };
        }
    } catch (err) {
        console.log(err);

        if (err.code === 11000 && err.name === 'MongoError') {
            return {
                error: 'Cannot register user. User already exists.',
            };
        }
    }
}
