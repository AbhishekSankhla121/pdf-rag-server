import express from "express"
import cors from 'cors'
import multer from "multer"

const storage  = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,'upload/')
    },
    filename: function (req,file,cb){
        const suffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
        cb(null, `${suffix}-${file.originalname}`)
    }
})

const upload = multer({ storage: storage })

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())

app.get('/',(req,res)=>{
    return res.json({status:"ok"})
})

app.post("/upload/pdf", upload.single('pdf'),(req,res)=>{
    return res.json({message:"uploaded"})
})

app.listen(PORT,console.log(`server started on ${PORT}`))