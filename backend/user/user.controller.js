const express = require('express');
const router = express.Router();
const userService = require('./user.service');
const schema = require('./user.schemas');
const Joi = require('@hapi/joi');
const myCustomJoi = Joi.extend(require('joi-phone-number'));
const tokenHelper = require('../helpers/token');
const session = require('express-session');
var cookieParser = require('cookie-parser');
const auth = require('../helpers/auth');
const verify = require('../helpers/verify');
const conf = require('../config.json');
const customePhoneValidator = require('../helpers/phone-validation');
const errorMsgs = require('../error-msgs.json');
const { error } = require('jquery');



// routes
router.post('/register', register); //required

module.exports = router;


async function register(req, res, next) {
  try {
    const { error, value } = schema.registerSchema.validate(req.body);
    if (!error) {

      let usr = await userService.register(value);

      if (usr.hasOwnProperty('error')) {
        res.status(400).json(usr);
      } else {
        res.json(usr);
      }
    } else {

      // res.status(400).json({ error : JSON.parse(error.message) });

      if (errorMsgs.register[error.details[0].context.key][error.details[0].type] !== undefined) {
        res.status(400).json({ error: errorMsgs.register[error.details[0].context.key][error.details[0].type] });
      }
      else {
        res.status(400).json({ error: errorMsgs.default });
      }
    }
  } catch (error) {
    res.status(400).json({ error: errorMsgs.default });
  }

  next();
}

