const express = require("express")
const { engine } = require("express-handlebars")
const expressSession = require("express-session")
const fileUpload = require("express-fileupload")
const dotenv = require("dotenv")
const path=require('path')
const { log } = require("console")
const dbs=require(path.join(__dirname,'dbs.js'))
const crypto=require('crypto')


dbs()



//baslangıc ayarları.............................................................................

dotenv.config()
const app=express()

//değişkenler....................................................................................

const time=1000*60*30
const SECRET_VALUE=process.env.SECRET_VALUE || 'myBlog'
const PORT=process.env.PORT || 5000
const API_URL=process.env.API_URL || 'http://127.0.0.1:5000'


//HANDLEBARS kullanmak için yapılması gereken ayarları yapıyoruz böl parçala ............................................
//şablon motorumuzun bulundugu alan 
app.engine('handlebars',engine())
app.set('view engine','handlebars')
app.set('views',path.join(__dirname,'./views'))




// middleware arayazılım dediğimiz kısım önemli atılan her isteğin içerisinde sunlar sunlar olsun tek seferde yapıyorsun
// app.use()=middleware demek 

app.use(express.json())  //frontend ile backend arasındaki iletişim json formatında olacak 
app.use(fileUpload())

app.use(expressSession({
    secret:SECRET_VALUE,
    resave:false,
    saveUninitialized:true,
    cookie:{path:'/',httpOnly:true,secure:false,maxAge:time}
}))



//frontend dosyaları html resimler vs vs istemcinin tarayıcısına yuklensin diyoruz
app.use(express.static(path.join(__dirname,'public')))




//*router tanımlama alanıdır

const indexPage=require(path.join(__dirname,'router','indexPage.js'))
const aboutPage=require(path.join(__dirname,'router','aboutPage.js'))
const addPage=require(path.join(__dirname,'router','addPage.js'))
const loginPage=require(path.join(__dirname,'router','loginPage.js'))
const registerPage=require(path.join(__dirname,'router','registerPage.js'))
const logoutPage=require(path.join(__dirname,'router','logoutPage.js'))
const singlePage=require(path.join(__dirname,'router','singlePage.js'))

// kendi middleware ımizi oluşturalım
app.use('/',(req,res,next)=>{
    const {userID}=req.session
    if (userID){
        res.locals.user=true
    }
    else{
        res.locals.user=false
    }
    next()
})


//*router kullanım alanı

app.use('/',indexPage)
app.use('/about',aboutPage)
app.use('/add',addPage)
app.use('/login',loginPage)
app.use('/register',registerPage)
app.use('/logout',logoutPage)
app.use('/single',singlePage)

app.use('/',(req,res,next)=>{
    res.render('site/error')

})


//ve portumuzu dinleyelim.................................................................................................

app.listen(PORT,()=>{
    console.log(`SERVER başarılı bir şekilde kuruldu... ${API_URL}`)
})