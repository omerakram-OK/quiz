const client = require('../helpers/mongodb');
const { ObjectId } = require('mongodb');
const auth = require('../helpers/auth');
const offsetlimit = require('../helpers/offset-limit');
const config = require('../config.json');
const { v4: uuidv4 } = require('uuid');


module.exports = {
    createQuiz,
  getUserReviews,
  updateQuizDetails,
  completeQuiz
};

async function getUserReviews(user, req) {

  try {
    var { offset, limit } = await offsetlimit(req.query.offset, req.query.limit)
    var reviews = await client.db("quizDB").collection('reviews').aggregate(
      [
        {
          '$match': {
            'user_id': user,
            'status': 'APPROVED'
          }
        }, {
          '$addFields': {
            'id': {
              '$toObjectId': '$product_id'
            }
          }
        }, {
          '$lookup': {
            'from': 'products',
            'localField': 'id',
            'foreignField': '_id',
            'as': 'product_details'
          }
        }, {
          '$unwind': {
            'path': '$product_details',
            'preserveNullAndEmptyArrays': true
          }
        }, {
          '$project': {
            'user_id': 1,
            'rating': 1,
            'order_id': 1,
            'description': 1,
            'status': 1,
            't': 1,
            'product_details': {
              'id': '$product_details._id',
              'title': 1,
              'images': 1
            }
          }
        }, {
          $sort: {
            _id: -1,
          },
        },
        {
          $skip: offset,
        },
        {
          $limit: limit,
        },
      ]).toArray();

    if (reviews.length > 0) {
      return {
        base_url: config.ADMIN_BASE_URL,
        reviews : reviews
      };
    }
    else {
      return {
        base_url: config.ADMIN_BASE_URL,
        reviews : []
      };
    }
  } catch (e) {

    console.log(e);
    return { error: "No reviews found" }
  }

}

async function updateQuizDetails(bodyValue, req) {
    try {
        const quizId = ObjectId(req.params.quizid);

        const quiz = await client.db("quizDB").collection("quiz").findOne({
            _id: quizId
    });

        if (quiz) {

            quiz.isStart = true;
            quiz.t = new Date();
            quiz.no_of_questions = 10;
            const updateQuizDetails = await client.db("quizDB").collection("quiz").findOneAndUpdate({
                _id: quizId
            }, {
                $set: quiz,
            }, {
                returnDocument: "after"
            });

            return updateQuizDetails.value;

        } else {
            return {
                error: "Address not updated",
            };
        }
    } catch (error) {
        return { error: "Unexpected error occured. " + error };
    }
}

async function createQuiz(req) {
    try {
        let user = await client
            .db("quizDB")
            .collection('users')
            .findOne({ _id: ObjectId(req.auth.userid) })

        if (user) {

            var result = await client .db("quizDB").collection('quiz').insertOne({
                user_id: req.auth.userid,
                standard: req.body.standard,
                difficulty: req.body.difficulty,
                no_of_questions: req.body.no_of_questions,
                attempted_questions: 0,
                is_completed: false,
                corrected_answers : 0,
                wrong_answers : 0,
                isStart : false,
                t: new Date(),
              });

              if(result.insertedId){
            return {
                message : "success",
                quiz_details: result
            }
          
        }
        else {
            return {
                error: "something went wrong."
            }
        }
        } else {
            return {
                error: 'no such orderId exist'
            }
        }
    } catch {
        return {
            error: 'Unexpected error occured. ' + error
        }
    }

}



async function completeQuiz(req) {
  try {
    const quizId = ObjectId(req.params.quizid);

    const quiz = await client.db("quizDB").collection("quiz").findOne({
        _id: quizId
});

      if (quiz) {

        quiz.is_completed = true;
        quiz.corrected_answers = req.body.corrected_answers;
        quiz.wrong_answers = req.body.wrong_answers;
        quiz.attempted_questions = req.body.attempted_questions;

        const updateQuizDetails = await client.db("quizDB").collection("quiz").findOneAndUpdate({
          _id: quizId
      }, {
          $set: quiz,
      }, {
          returnDocument: "after"
      });

      return updateQuizDetails.value;
      
      } else {
          return {
              error: 'no such orderId exist'
          }
      }
  } catch {
      return {
          error: 'Unexpected error occured. ' + error
      }
  }

}






