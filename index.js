import express from "express"
import cors from 'cors'
import multer from "multer"
import { loadPdf } from "./loadpdf.js"
import "dotenv/config";
import { createEmbeddings } from "./createEmbeddings.js"
import { storeEmbeddings } from "./storeEmbeddings.js"
import { retriveChunks } from "./getUserData.js"
import { buildContext } from "./context.js"
import { generateResponse } from "./genrateRespose.js"
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const uploadDir = process.env.VERCEL
  ? "/tmp/pdf-rag-uploads"
  : path.resolve("upload");

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      // Create directory if it doesn't exist
      await mkdir(uploadDir, { recursive: true });

      cb(null, uploadDir);
    } catch (error) {
      cb(error);
    }
  },

  filename: (req, file, cb) => {
    const filename = `${randomUUID()}-${path.basename(file.originalname)}`;
    cb(null, filename);
  },
});
const upload = multer({ storage: storage })

const app = express()
app.use(express.json())
const PORT = process.env.PORT || 5000

const allowedOrigins = [
  "http://localhost:3000",
  "https://pdf-rag-client-navy.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.get('/',(req,res)=>{
    return res.json({status:"application is working "})
})

app.get('/health',(req,res)=>{
    return res.json({status:"application is working "})
})

app.post("/chat",async(req,res)=>{
    const userID = req.body.userID;
    const message = req.body.message;
     if(!userID || !message) return req.status(404).json({message:"required all fields"})
    const embedding = await createEmbeddings(message)
    const payload = await retriveChunks(embedding[0],userID)
    console.log(payload)
    const context = await buildContext(payload)
    const respose = await generateResponse( message,context)
   return res.status(200).json({message:"chat is working successfully",data:{respose,payload}})
})

app.post("/upload/pdf", upload.single('pdf'),async(req,res)=>{
   const filePath = req.file.path;
   const userID = req.body.userID;
   if(!userID) return req.status(404).json({message:"UseriD not found"})
   if(!filePath) return req.status(400).json({message:"unable to upload pdf"})
   const loadpdf = await loadPdf(filePath)
console.log("load pdf working",loadPdf)
   const embedding = await createEmbeddings(loadpdf)
   console.log("create embediing woring",createEmbeddings)
   if(!embedding.length>0)return req.status(400).json({message:"something is wrong with genrating embeddings"})
   await storeEmbeddings(filePath,loadpdf,embedding,userID)
    return res.json({message:"file uploaded sucessfully!!"})
})



if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server started on ${PORT}`);
    });
}

export default app;