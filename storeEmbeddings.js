import { QdrantClient } from "@qdrant/js-client-rest"
import { v4 as uuidv4 } from 'uuid';
import "dotenv/config";


export const storeEmbeddings =async(filePath,loadpdf,embedding,userID)=>{

    try {
        
        const client = new QdrantClient({
            url: process.env.QDRANT_URL,
            apiKey: process.env.QDRANT_KEY,
        });
        const collectionExist = await client.collectionExists("pdf-docs")
        
        if(!collectionExist.exists){
        await client.createCollection("pdf-docs",{
            vectors:{size:384,distance:"Cosine"}
        })
        
        }
        await client.createPayloadIndex("pdf-docs", {
            field_name: "userID",
            field_schema: "keyword",
            wait: true,
        });
        const points = loadpdf.map((chunk,index)=>{
        return {
            id: uuidv4(),
            vector: embedding[index],
            payload: {text:chunk , filePath, page: index+1,userID}
        }
    })
    await client.upsert("pdf-docs", { points });
    } catch (error) {
        console.log("eroor",error)
    }
}