const Joi = require('@hapi/joi');
 
const quizSchema = Joi.object({
    standard: Joi.string().required(),
    difficulty: Joi.string().required(),
});

const completeQuizSchema = Joi.object({
    attempted_questions: Joi.number().integer().message("Invalid quantity. ").min(0).message("Invalid quantity. ").required(),
    corrected_answers: Joi.number().integer().message("Invalid quantity. ").min(0).message("Invalid quantity. ").required(),
    wrong_answers: Joi.number().integer().message("Invalid quantity. ").min(0).message("Invalid quantity. ").required(),
});

 const paramsSchema = Joi.string().required();

module.exports = {
    quizSchema,
    paramsSchema,
    completeQuizSchema
};