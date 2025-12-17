const express = require("express");
const router = express.Router({ mergeParams: true });
const review = require("../models/review.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { validatereview, isLoggedIn, isReviewauthor } = require("../middleware.js");

const reviewController = require("../controllers/review.js")



router.route("/")
  .post(isLoggedIn,validatereview, wrapAsync(reviewController.createreview)) // Review route


router.route("/:reviewId")
  .delete(isLoggedIn,isReviewauthor, wrapAsync(reviewController.destroyreview))   //reviews delete


/*
router.delete("/:reviewsId", wrapAsync(async (req, res) => {
  let { id , reviewId} = req.params;
  let Listing = await listing.findByIdAndUpdate(id , {$pull: {reviews : reviewId}})
  await review.findByIdAndDelete(reviewId);

  res.redirect(`/listings/${id}`);
}))
*/


module.exports = router;