import express from "express"
import cors from 'cors'
import multer from "multer"
import { loadPdf } from "./loadpdf.js"

import "dotenv"
import { createEmbeddings } from "./createEmbeddings.js"
import { storeEmbeddings } from "./storeEmbeddings.js"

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
   const userID = req.body.userID;
   console.log(userID)
   if(!filePath) return req.status(400).json({message:"unable to upload pdf"})
   const loadpdf = await loadPdf(filePath)
   const embedding = await createEmbeddings(loadpdf)
   console.log("working1")
   if(!embedding.length>0)return req.status(400).json({message:"something is wrong"})
   const result = await storeEmbeddings(filePath,loadpdf,embedding,userID)
 console.log("working2")
    return res.json({message:"uploaded"})
})

app.listen(PORT,console.log(`server started on ${PORT}`))