import { pipeline } from "@huggingface/transformers"



export async function createEmbeddings(chunks){
    try {
   const extractor = await pipeline(
    "feature-extraction",
    "Xenova/all-MiniLM-L6-v2"
);
// const extractor = await pipeline(
//     "feature-extraction",
//     "nomic-ai/nomic-embed-text-v1.5"
// );
    const embedding = await extractor(chunks,{pooling:"mean",normalize: true})
    return embedding.tolist()  
    } catch (error) {
        console.log("error in pdf create embeddings",error)
    }
}