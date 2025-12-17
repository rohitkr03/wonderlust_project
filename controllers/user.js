const user = require("../models/user");


module.exports.rendersignupform = (req, res) => {
    res.render("../views/users/signup.ejs")
}

module.exports.signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newuser = new user({ username, email });
        const registeduser = await user.register(newuser, password);
        console.log(registeduser);
        req.login(registeduser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "welcome to wanderlust");
            res.redirect("/listings");
        })

    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
};




module.exports.renderLoginform = (req, res) => {
    res.render("../views/users/login.ejs")
};

module.exports.login = async (req, res) => {
    req.flash("success", "welcome back to wanderlust");
    let redirectUrl = res.locals.redirect || "/listings";
    res.redirect(redirectUrl);
};



module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "you are logout");
        res.redirect("/listings");
    })
};