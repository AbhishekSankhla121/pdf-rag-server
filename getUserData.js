import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({host:"localhost",port:6333})

export async function retriveChunks(QueryEmbedding,userID) {
    try {
    const results = await client.query("pdf-docs", {
    query: QueryEmbedding,
    filter: {
        must: [
          {
            key: "userID",
            match: {
              value: userID,
            },
          },
        ],
      },
    with_payload: true,
    limit: 3,
   });
  return results.points   
    } catch (error) {
    console.log("eroor in fetch docs",error)
    }

}