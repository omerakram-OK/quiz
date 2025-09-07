const client = require('../helpers/mongodb');
const bcrypt = require('bcrypt');
const conf = require('../config.json');
const jwt = require('jsonwebtoken');
const refreshToken = require('../helpers/refresh-token')
const offsetlimit = require('../helpers/offset-limit');
const { ObjectId, Double, Int32 } = require('mongodb');
const errorMsgs = require('../error-msgs.json');
const { error } = require('console');


async function Questions(diff, stand) {
    try {
        const questions = await client.db("quizDB")
            .collection("questions")
            .aggregate([
                { 
                    $match: { 
                        difficulty: diff, 
                        standard: stand 
                    } 
                },
                { 
                    $sample: { size: 10 }  // Randomly select 10 questions
                }
            ])
            .toArray();

        if (questions.length > 0) {
            return questions;
        } else {
            return {
                error: "No questions found.",
            };
        }
    } catch (error) {
        return {
            error: "Unexpected error occurred. " + error,
        };
    }
}



module.exports = {
    Questions,
};