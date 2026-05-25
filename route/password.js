const {
  getforgotpasswordview,sendForgotPasswordLink, getResetPasswordView,
  resetThePassword,} = require("../controllers/passwordController");
const express=require('express');
  const router = express.Router();

// /password/forgot-password
router
  .route("/forgot_password")
  .get(getforgotpasswordview)
  .post(sendForgotPasswordLink);


// /password/reset-password/:userId/:token
router.route("/reset_password/:userId/:token")
  .get(getResetPasswordView)
  .post(resetThePassword)

module.exports = router;