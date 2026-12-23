import { QdrantClient } from "@qdrant/js-client-rest"
import { v4 as uuidv4 } from 'uuid';

export const storeEmbeddings =async(filePath,loadpdf,embedding,userID)=>{

    try {
        const client = new QdrantClient({host:"localhost",port:6333})
        const collectionExist = await client.collectionExists("pdf-docs")
        
        if(!collectionExist.exists){
        await client.createCollection("pdf-docs",{
            vectors:{size:384,distance:"Cosine"}
        })
        }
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