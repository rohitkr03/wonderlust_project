if (process.env.NODE_ENV != "production") {
  require('dotenv').config()
}

const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");

const listingsroute = require("./route/listing.js")
const reviewsroute = require("./route/review.js")
const userroute = require("./route/user.js")


const session = require('express-session')
const MongoStore = require('connect-mongo').default;

const flash = require('connect-flash')

const mongoose = require('mongoose');
const { Cookie } = require("express-session");
const { date } = require("joi");

const passport = require("passport");
const Localstrategy = require("passport-local");
const user = require("./models/user.js");

const dburl = process.env.ATLASDB_URL;

async function main() {
  await mongoose.connect(dburl);
  console.log("MongoDB connected");
}
main().catch(err => console.log(err));


/*
 // mongo_url = "mongodb://127.0.0.1:27017/wanderlust"

const dburl = mongoose.connect(process.env.ATLASDB_URL);

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect(dburl);
}
*/


app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "public")));

const store = MongoStore.create({
  mongoUrl: dburl,
  crypto : {
     secret: process.env.SCERET,
  },
  touchAfter: 24*3600,
});
store.on("error", (err) => {
  console.log("ERROR in mongo session", err);
});


const sessionOptions = {
  store,
  secret: process.env.SCERET,
  resave: false,
  saveUninitialized: true,
  Cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000 ,
    maxAge: 7 * 24 * 60 * 60 * 1000 ,
    httpOnly : true
  }
}

app.use(session(sessionOptions));
app.use(flash());


app.use(passport.initialize());
app.use(passport.session());

passport.use(new Localstrategy(user.authenticate()));
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());


/*
app.get("/", (req, res) => {
  res.send("working root");
});

*/

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
})

app.use("/listings",listingsroute);
app.use("/listings/:id/reviews",reviewsroute);
app.use("/",userroute);


app.all(/.*/, (req, res, next) => {
  next(new ExpressError(404, "page not found"));
});

app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("listings/error.ejs", { message });
});

app.listen(8080, () => {
  console.log("Server listerning on port 8080");
})


