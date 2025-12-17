const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const user = require("../models/user");
const passport = require("passport");
const { saveRidirectUrl } = require("../middleware.js");

const usercontroller = require("../controllers/user.js")

          //SIGN-UP--
router.route("/signup")
 .get(usercontroller.rendersignupform)
 .post(wrapAsync(usercontroller.signup));

         // LOGIN--
router.route("/login")
  .get(usercontroller.renderLoginform)
  .post( saveRidirectUrl,passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    usercontroller.login)


         //LOGOUT--
router.route("/logout")
  .get(usercontroller.logout);


module.exports = router;