const express = require('express');
const router = express.Router();
const reviewService = require('./quiz.service');
const schema = require('./quiz.schemas');
const verify = require('../helpers/verify');


// routes
router.post('/',verify, createQuiz);
router.post('/:quizid/finish',verify, finishQuiz);
router.put('/:quizid',verify, updateQuiz);
router.get('/',verify, getReviews);


module.exports = router;

async function getReviews(req, res, next) {

  var reviews = await reviewService.getUserReviews(req.auth.userid, req);

  if (!reviews.hasOwnProperty('error')) {
    console.log(reviews);
    res.status(200).json(reviews);
  }
  else {

    res.status(400).json({ error: 'No reviews found' });
  }
  next();
}

async function updateQuiz(req, res) {
    const { error, value } = schema.paramsSchema.validate(req.params.quizid);

    if (!error) {

            let result = await reviewService.updateQuizDetails(value, req);
            if (result.hasOwnProperty("error")) {
                res.status(400).json(result);
            } else {
                res.status(200).json(result);
            }

    } else {
        res.status(400).json({ error: error.message });
    }
}

async function createQuiz(req, res, next) {

  const { error, value } = schema.quizSchema.validate(req.body);
  if (!error) {

    let review = await reviewService.createQuiz(req);
    if (review.hasOwnProperty('error')) {
      res.status(400).json(review);
    } else {
      res.json(review);
    }
  } else {
    res.status(400).json({ error: error.message });
  }

  next()
}

async function finishQuiz(req, res, next) {

  const { error, value } = schema.completeQuizSchema.validate(req.body);
  if (!error) {

    let review = await reviewService.completeQuiz(req);
    if (review.hasOwnProperty('error')) {
      res.status(400).json(review);
    } else {
      res.json(review);
    }
  } else {
    res.status(400).json({ error: error.message });
  }

  next()
}

