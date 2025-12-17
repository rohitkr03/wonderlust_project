const express = require("express");
const router = express.Router();
const listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isowner, validatelisting } = require("../middleware.js");

const listingController = require("../controllers/listing.js")

const multer = require('multer')
const { storage } = require("../cloudconfig.js")
const upload = multer({ storage })

// index route
router.route("/")
  .get(wrapAsync(listingController.index))  //index route
  .post(isLoggedIn, validatelisting,upload.single("listing[image]"), wrapAsync(listingController.createNewlisting))  //save new listing route


router.route("/new")
  .get(isLoggedIn, listingController.renderNewform);           // render new form for create new listing


router.route("/:id/edit")
  .get(isLoggedIn, isowner,wrapAsync(listingController.renderEditform))   // render new form for edit listing



router.route("/:id")
  .get(wrapAsync(listingController.showlisting))   //show route
  .put(isLoggedIn, isowner,upload.single("listing[image]"), validatelisting, wrapAsync(listingController.updatelisting))   // update route
  .delete(isLoggedIn, isowner, wrapAsync(listingController.destroylisting)); // delete route


module.exports = router;