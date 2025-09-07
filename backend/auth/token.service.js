const client = require("../helpers/mongodb");
const config = require("../config.json");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const emailHelper = require("../helpers/mailer.js");
const verify = require("../helpers/auth");
const refreshToken = require("../helpers/refresh-token");
const phoneHelper = require("../helpers/phone-verification");
const { ObjectId, Double, Int32 } = require("mongodb");
const errorMsgs = require("../error-msgs.json");
const event = require("events");
class _emitter extends event.EventEmitter {}
const emitter = new _emitter();

module.exports = {
  authenticate,
  getRefreshToken,
  forgotPassword,
  resetForgotPassword,
  forgotPasswordPhone,
  verifyForgotPhoneNumber,
  resetForgotPasswordPhone,
  resetPassword,
  logout,
};

async function authenticate({ email, password }) {

  try {

      let docs = await client.db('quizDB').collection('users').find({ email: email.toLowerCase() }).toArray();

      if (docs.length > 0) {

          let user = docs[0];

          if (user.role_id !== 1) {
              if (await bcrypt.compare(password, user.password)) {

                  //enter registration token in database

                  let { password, ...userWithoutPassword } = user;

                      const token = jwt.sign(
                          {
                              userid: userWithoutPassword._id,
                              ipv: true
                          },
                          config.secret
                      );


                      var res = await refreshToken(userWithoutPassword._id.toString(), userWithoutPassword.ipv, null)

                      if (res.hasOwnProperty('error')) {
                          return {
                              error: res.error
                          }

                      }
                      else {
                          userWithoutPassword.token = {
                              access_token: token,
                              refresh_token: res.refresh_token,
                              ttl: 3600
                          }
                          return userWithoutPassword;
                      }

                  
                 
              }
              else {
                  return {
                      error: errorMsgs.login.password.invalid
                  }
              }
          } else {
              return {
                  error: "Admin's account is not allowed to login",
              };
          }
      }
      else {

          return {
              error: errorMsgs.login.password.invalid
          };
      }
  }
  catch (ex) {
      if ((ex.code === 11000) || (ex.name === 'MongoError')) {

          return {
              error: "Login failed. Error occured. " + ex
          }
      }

      return {
          error: errorMsgs.login.password.invalid
      }

  }
}

async function getRefreshToken({ refresh_token }) {
  try {
    let doc = await client
      .db("quizDB")
      .collection("refresh_tokens")
      .findOne({ refresh_token: { $in: [refresh_token] } });

    if (doc) {
      const token = jwt.sign(
        {
          userid: doc.user_id,
        },
        config.secret
      );

      var res = await refreshToken(doc.user_id, doc.ipv, refresh_token);

      if (res.hasOwnProperty("error")) {
        return {
          error: res.error,
        };
      } else {
        return {
          access_token: token,
          refresh_token: res.refresh_token,
          ttl: 3600,
        };
      }
    } else {
      return {
        error: "Token does not exist.",
      };
    }
  } catch (e) {
    return {
      error: "something went wrong.",
    };
  }
}

async function forgotPassword({ email }) {
  let doc = await client
    .db("quizDB")
    .collection("users")
    .findOne({ email: email });

  if (doc) {
    /*
     * User found
     * Now generate a 'forgot password token'
     * Save the hash in the db
     * Send it to the user via registered email address.
     */

    let forgotPwdToken = uuidv4();
    let forgotPwdToken_hash = await bcrypt.hash(
      forgotPwdToken,
      await bcrypt.genSalt(10)
    );

    let result = await client
      .db("quizDB")
      .collection("forgotpwd")
      .updateOne(
        {
          email: doc.email,
        },
        {
          $set: {
            forgot_token: forgotPwdToken_hash,
          },
        },
        {
          upsert: true,
        }
      );

    //To be replaced with FlytUtils.sendEmail(user_email, forgotPwdToken); later on.
    console.log("ok forget ", forgotPwdToken);
    emailHelper.sendForgotPasswordEmail(
      doc.full_name,
      doc.email,
      forgotPwdToken
    );
    console.log(`Sent password reset email to ${doc.email}`);

    return {
      message: "You have been sent a password reset email.",
    };
  } else {
    return null;
  }
}

async function resetForgotPassword({
  email,
  forgot_pwd_token,
  new_password,
  confirm_new_password,
}) {
  try {
    let doc = await client
      .db("quizDB")
      .collection("forgotpwd")
      .findOne({ email: email });

    if (doc && (await bcrypt.compare(forgot_pwd_token, doc.forgot_token))) {
      /*
       *   Check if forgot password token is present in the db
       *   Compare Hash(forgot_pwd_token) (from the http request) and forgot_pwd_token (already hashed) (from the db)
       *   If true change the user password (follow same standards as registration)
       *   *   Delete the record from "forgotpwd" collection
       *   If not reject the request
       */
      if (new_password === confirm_new_password) {
        let result = await client
          .db("quizDB")
          .collection("users")
          .updateOne(
            {
              email: doc.email,
            },
            {
              $set: {
                password: await bcrypt.hash(
                  new_password,
                  await bcrypt.genSalt(10)
                ),
              },
            }
          );

        if (result.modifiedCount === 1) {
          let delResult = await client
            .db("quizDB")
            .collection("forgotpwd")
            .deleteOne({
              email: doc.email,
            });

          if (delResult.deletedCount == 1) {
            return {
              // message: 'Your password has been reset successfully. Please login with your new credentials.'
              message: true,
            };
          } else {
            return {
              message: "Could not change password.",
            };
          }
        } else {
          return {
            message: "Could not change password.",
          };
        }
      } else {
        return {
          message: "Password mismatch",
        };
      }
    } else {
      return {
        message: "Could not change password.",
      };
    }
  } catch (e) {
    return {
      error: "Something went wrong.",
    };
  } finally {
  }
}

async function forgotPasswordPhone({ phone }) {
  let doc = await client
    .db("quizDB")
    .collection("users")
    .findOne({ phone: phone });

  if (doc) {
    /*
     * User found
     * Now generate a 'forgot password token'
     * Save the hash in the db
     * Send it to the user via registered email address.
     */

    let otp_sent = await phoneHelper.sendOTP(doc.phone);

    if (otp_sent.result === "sent") {
      console.log(`Sent password reset otp to ${doc.phone}`);

      return {
        message: `Sent password reset otp to ${doc.phone}`,
      };
    } else {
      return {
        error: `OTP sent failed phone to ${doc.phone}`,
      };
    }
  } else {
    return {
      error: "User does not exist.",
    };
  }
}

async function verifyForgotPhoneNumber(req) {
  try {
    let doc = await client
      .db("quizDB")
      .collection("users")
      .findOne({ phone: req.phone });

    if (doc) {
      var verifyResult = await twillioClient.verify
        .services(config.twillio_sid)
        .verificationChecks.create({
          to: `+${req.phone}`,
          code: req.code,
        });

      if (verifyResult.status === "approved") {
        let forgotPwdToken = uuidv4();

        let forgotPwdToken_hash = await bcrypt.hash(
          forgotPwdToken,
          await bcrypt.genSalt(10)
        );

        let result = await client
          .db("quizDB")
          .collection("forgotpwdphone")
          .updateOne(
            {
              phone: doc.phone,
            },
            {
              $set: {
                forgot_token: forgotPwdToken_hash,
              },
            },
            {
              upsert: true,
            }
          );
        if (result.modifiedCount > 0 || result.upsertedCount > 0) {
          return {
            message: "otp verified " + doc.phone,
            forgot_token: forgotPwdToken,
          };
        } else {
          return {
            error: "Could not verify phone number. Something went wrong.",
          };
        }
      } else {
        return {
          error: "otp verification failed" + doc.phone,
        };
      }
    } else {
      return {
        error: "User does not exist.",
      };
    }
  } catch (err) {
    console.log(err);

    return {
      error: "Could not verify phone number. Something went wrong.",
    };
  }
}

async function resetForgotPasswordPhone({
  phone,
  forgot_pwd_token,
  new_password,
  confirm_password,
}) {
  try {
    let doc = await client
      .db("quizDB")
      .collection("forgotpwdphone")
      .findOne({ phone: phone });

    let verify_resettoken = await bcrypt.compare(
      forgot_pwd_token,
      doc.forgot_token
    );

    if (verify_resettoken) {
      /*
       *   Check if forgot password token is present in the db
       *   Compare Hash(forgot_pwd_token) (from the http request) and forgot_pwd_token (already hashed) (from the db)
       *   If true change the user password (follow same standards as registration)
       *   *   Delete the record from "forgotpwd" collection
       *   If not reject the request
       */

      if (new_password === confirm_password) {
        let result = await client
          .db("quizDB")
          .collection("users")
          .updateOne(
            {
              phone: doc.phone,
            },
            {
              $set: {
                password: await bcrypt.hash(
                  new_password,
                  await bcrypt.genSalt(10)
                ),
              },
            }
          );

        if (result.modifiedCount === 1) {
          let delResult = await client
            .db("quizDB")
            .collection("forgotpwdphone")
            .deleteOne({
              phone: doc.phone,
            });

          if (delResult.deletedCount == 1) {
            return {
              message:
                "Your password has been reset successfully. Please login with your new credentials.",
            };
          } else {
            return {
              error: "Could not change password.",
            };
          }
        } else {
          return {
            error: "Could not change password.",
          };
        }
      } else {
        return {
          error: "password mismatch",
        };
      }
    } else {
      return {
        error: "Could not change password.",
      };
    }
  } catch (e) {
    return {
      error: "something went wrong.",
    };
  }
}

/*
 *   This is an authenticated call.
 *   Extract user id from the jwt token and compare with "email" (parameter). Needs to be implemented in the controller.
 *   Then hash(old_password) with existing password from the database.
 *       *   IF they match, hash(new_password) and update it in the database.
 *               *   Send Success message to the user.
 *               *   Do not log out the user.
 *       *   ELSE Reject the request.
 */

async function resetPassword(userid, value) {
  try {
    let doc = await client
      .db("quizDB")
      .collection("users")
      .findOne({ _id: ObjectId(userid) });
    console.log(doc);
    if (value.new_password == value.confirm_password) {
      if (doc && (await bcrypt.compare(value.old_password, doc.password))) {
        let result = await client
          .db("quizDB")
          .collection("users")
          .updateOne(
            {
              _id: ObjectId(userid),
            },
            {
              $set: {
                password: await bcrypt.hash(
                  value.new_password,
                  await bcrypt.genSalt(10)
                ),
              },
            }
          );

        if (result.modifiedCount == 1) {
          return {
            message:
              "Your password has been changed successfully. Please login with your new credentials.",
          };
        }
      } else {
        return {
          error: "Could not change password.",
        };
      }
    } else {
      return {
        error: "Password missmatch",
      };
    }
  } catch (e) {
    return {
      error: "Could not change password.",
    };
  }
}

async function thirdPartyLogin(data, token, device_token) {
  let userRecord = await client
    .db("quizDB")
    .collection("users")
    .findOne({ email: data.email });

  if (!userRecord) {
    let ipv = false;
    var newUser = new Object({
      socialid: data.userId,
      full_name: data.name,
      email: data.email,
      ipv: ipv,
      iev: false,
      loyalty_points: {
        earned: 0,
        avaiable: 0,
      },
      role_id: 2,
      user_type: "customer",
    });

    let result = await client.db("quizDB").collection("users").insertOne(newUser);

    if (result.insertedId) {
      let id = result.insertedId.toString();
      let user_cart = await client
        .db("quizDB")
        .collection("cart")
        .findOne({ user_id: id });
      if (!user_cart) {
        // create user cart
        //var cart = createCart(0, 0);
        cart.user_id = result.insertedId.toString();

        // Creating cart when user signup
        await client.db("quizDB").collection("cart").insertOne(cart);
      }

      // Register customer on stripe
      emitter.emit("create_stripe_customer", id);

      if (device_token) {
        var query = { user_id: result._id, device_token: device_token };
        var newValue = {
          $set: {
            user_id: result._id,
            device_token: device_token,
            logged_in: true,
          },
        };
        await client
          .db("quizDB")
          .collection("tokens")
          .updateOne(query, newValue, { upsert: true });
      }

      const token = jwt.sign(
        {
          userid: result.insertedId,
          ipv: ipv,
        },
        config.secret
      );

      var res = await refreshToken(result.insertedId.toString(), ipv);

      if (res.hasOwnProperty("error")) {
        return {
          error: res.error,
        };
      } else {
        return {
          registered: true,
          message: "Please verify your phone number",
          verifyPhoneNumber: true,
          full_name: data.name,
          token: {
            access_token: token,
            refresh_token: res.refresh_token,
            ttl: 3600,
          },
        };
      }
    } else {
      return { error: "Login failed! Please sign up" };
    }
  } else {
    if (userRecord.role_id !== 1) {
      if (device_token) {
        var query = { user_id: userRecord._id, device_token: device_token };
        var newValue = {
          $set: {
            user_id: userRecord._id,
            device_token: device_token,
            logged_in: true,
          },
        };

        await client
          .db("quizDB")
          .collection("tokens")
          .updateOne(query, newValue, { upsert: true });
      }
      if (userRecord.ipv) {
        const token = jwt.sign(
          { userid: userRecord._id, ipv: true },
          config.secret
        );

        let { password, ...userWithoutPassword } = userRecord;

        var res = await refreshToken(userRecord._id.toString(), userRecord.ipv);

        if (res.hasOwnProperty("error")) {
          return {
            error: res.error,
          };
        } else {
          userWithoutPassword.token = {
            access_token: token,
            refresh_token: res.refresh_token,
            ttl: 3600,
          };
          return userWithoutPassword;
        }
      } else {
        const token = jwt.sign(
          {
            userid: userRecord._id,
            ipv: false,
          },
          config.secret
        );

        var res = await refreshToken(userRecord._id.toString(), false);

        if (res.hasOwnProperty("error")) {
          return {
            error: res.error,
          };
        } else {
          return {
            registered: true,
            message: "Please verify your phone number",
            verifyPhoneNumber: true,
            full_name: data.name,
            token: {
              access_token: token,
              refresh_token: res.refresh_token,
              ttl: 3600,
            },
          };
        }
      }
    } else {
      return {
        error: {
          en: "Admin's account is not allowed to login",
          ar: "",
        },
      };
    }
  }
}

async function logout(userid, req) {
  try {
    var refresh_token = await client
      .db("quizDB")
      .collection("refresh_tokens")
      .findOneAndDelete({ user_id: userid, refresh_token: req.refresh_token });

    if (!refresh_token.value) {
      return {
        error: "User does not exists. Error occurred",
      };
    } else {
      await client
        .db("quizDB")
        .collection("tokens")
        .findOneAndDelete({
          user_id: ObjectId(userid),
          device_token: req.device_token,
        });

      return {
        message: "logout successfully",
      };
    }
  } catch (err) {
    console.log(err);

    if (err.code === 11000 && err.name === "MongoError") {
      return {
        error: "Cannot register user. User already exists.",
      };
    }
  }
}

emitter.on("create_stripe_customer", async (user_id) => {
  try {
    const customer = await stripe.customers.create({
      metadata: {
        user_id: user_id,
      },
    });

    if (customer.id) {
      let updateResult = await client
        .db("quizDB")
        .collection("users")
        .updateOne(
          { _id: ObjectId(user_id) },
          { $set: { stripe_id: customer.id } }
        );
      console.log(updateResult);
    }
  } catch (err) {
    console.log(err.message);
  }
});
