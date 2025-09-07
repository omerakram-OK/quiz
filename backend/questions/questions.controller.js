const express = require('express');
const router = express.Router();
const schema = require('./questions.schemas');
const Joi = require('@hapi/joi');
const verify = require('../helpers/verify');
const conf = require('../config.json');
const errorMsgs = require('../error-msgs.json');
const { error } = require('jquery');
const questionsService = require('./questions.service');
// routes

router.get("/:quizid/:standard/:difficulty", verify, getDetailsOfProperty); //required
module.exports = router;


async function getDetailsOfProperty(req, res) {
    const { error, value } = schema.paramsSchema.validate(req.params.standard);
    if (!error) {
        let result = await questionsService.Questions(req.params.difficulty,value);

        if (result.hasOwnProperty("error")) {
            res.status(400).json(result);
        } else {
            res.status(200).json(result);
        }
    } else {
        res.status(400).json({ error: error.message });
    }
}
