import express from "express"
import cors from 'cors'
import multer from "multer"
import { loadPdf } from "./loadpdf.js"
import { QdrantClient } from "@qdrant/js-client-rest"
import "dotenv"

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

app.post("/upload/pdf", upload.single('pdf'),async(req,res)=>{
   const filePath = req.file.path;
   if(!filePath) return req.status(400).json({message:"unable to upload pdf"})
   const client = new QdrantClient({url:`http://localhost:6333`})
   const loadpdf = await loadPdf(filePath)
   const embedding = loadpdf.map((element,index)=>{
    return element
   })
   console.log("emebedding",embedding)
    return res.json({message:"uploaded"})
})

app.listen(PORT,console.log(`server started on ${PORT}`))