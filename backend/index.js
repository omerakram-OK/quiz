const express = require('express')
const app = express()
const {port} = require('./config.json')
const cors = require('cors');
const bodyParser = require('body-parser');
const jwtAuthenticate = require('./helpers/jwt-authentication')
const errorHandler = require('./helpers/error-handler')
const path = require("path")
// app.use(bodyParser.urlencoded({ extended: false }));
const session = require('express-session');
var cookieParser = require('cookie-parser')
app.use(express.static(path.join(__dirname)));

app.use(session({ secret: 'cats', resave: false, saveUninitialized: true }));
app.use(cookieParser());

app.set("view engine", "ejs");
app.use(cors({ origin: '*' }));


// use JWT auth to secure the api
app.use(jwtAuthenticate());

app.use('/auth', bodyParser.urlencoded({ extended: false }), bodyParser.json(), require('./auth/token.controller'));
app.use('/user', bodyParser.urlencoded({ extended: false }), bodyParser.json(), require('./user/user.controller'));
app.use('/questions', bodyParser.urlencoded({ extended: false }), bodyParser.json(), require('./questions/questions.controller'));
app.use('/quiz', bodyParser.urlencoded({ extended: false }), bodyParser.json(), require('./quiz/quiz.controller'));


app.use('/docs', require('./docs/docs.js'));

app.use(errorHandler);

app.listen(port);

module.exports = app;