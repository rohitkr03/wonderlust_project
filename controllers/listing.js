// const listing = require("../models/listing.js");
const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
  const alllisting = await Listing.find();
  res.render("listings/listing.ejs", { alllisting });
};




module.exports.renderNewform = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.createNewlisting = async (req, res, next) => {
  let url = req.file.path;
  let filename = req.file.filename;
  // console.log(url,".." ,filename);
  const newlisting = new Listing(req.body.listing);
  newlisting.owner = req.user._id;
  newlisting.image = { url, filename };
  await newlisting.save();
  req.flash("success", "New listing created!");
  res.redirect("/listings");
};




module.exports.renderEditform = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findByIdAndUpdate(id);
  if (!listing) {
    req.flash("error", "Listing you requests for does not exist!");
    res.redirect("/listings");
  }
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload","/upload/w_250");
  res.render("listings/edit.ejs", { listing , originalImageUrl});
};

module.exports.updatelisting = async (req, res) => {
  let { id } = req.params;
  console.log("REQ.BODY:", req.body);

  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing },{ new : true}); 

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  

  req.flash("success", "listing Updated!");
  res.redirect(`/listings/${id}`);
};





module.exports.destroylisting = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndDelete(id);
  console.log(listing);
  req.flash("success", "listing Deleted!");
  res.redirect("/listings");
};


module.exports.showlisting = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({ path: "reviews", populate: { path: "author", } }).populate("owner");
  if (!listing) {
    req.flash("error", "Listing you requests for does not exist!");
    res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listing });
};