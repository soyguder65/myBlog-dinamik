const mongoose=require('mongoose')
const dotenv=require('dotenv')
dotenv.config()



const conn=()=>{
    mongoose.connect(process.env.DB_URL,{
        dbname:'myBlog'
        }).then(()=>{
            console.log("DB Aktif")
                   
        }).catch((hata)=>{
console.log(hata)
        })
}

module.exports=conn