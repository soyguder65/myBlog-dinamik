const express = require("express");
const router = express.Router();
const { join } = require("path");
const User = require(join(__dirname, "..", "model", "userModel.js"));






router.get("/", (req, res) => {
  if (res.locals.user) {
    return res.redirect("/error");
  }
  res.render("site/register");
});






router.post("/", async (req, res) => {
  try {
    if (!req.body) {
      return res.json({
        case: false,
        message: "veri iletilemedi",
      });
    }
    const { email, username, password } = req.body;
    if (!email || !username || !password) {
      return res.json({
        case: false,
        message: "veri iletilemedi"
      });
    }


    //mail adresinin doğru girilmesini kontrol edebilirsin
    // const gmailRGX=new RegExp(/@gmail.com/,'g');

    // if(!gmailRGX.test(email)){
    //   return res.json({
    //     case:false,
    //     message:'Email alanı hatalıdır !'
    //   })
    // }


    const userControl = await User.find({ 'email': email}).exec();

    if (userControl.length != 0) {
      return res.json({
        case: false,
        message: "E-mail alanı zaten kayıtlıdır..."
      });
    }

    const user = new User({
      email: email,
      username: username,
      password: password,
    });
    user
      .save()
      .then((data) => {
        let ID = data._id;
        ID = String(ID);
        req.session.userID = ID
        return res.json({
          case: true,
          message: "kullanıcı kaydı başarılı şekilde yapılmıştır"
        });
      })
      .catch((err) => {
        console.log(err);
        return res.json({
          case: false,
          message: "bir hata oluştu",
        });
      });
  } catch (error) {
    console.log(error);
    return res.json({
      case: false,
      message: "beklenilmeyen hata oluştu"
    });
  }
});

module.exports = router;

/*
req.body=post
req.query={get,put,delete}
req.params={get,put,delete}

*/
