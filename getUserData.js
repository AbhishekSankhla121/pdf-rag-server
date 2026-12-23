import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

        console.log("QDRANT URL:", process.env.QDRANT_URL);
        const client = new QdrantClient({
            url: process.env.QDRANT_URL,
            apiKey: process.env.QDRANT_KEY,
        });

export async function retriveChunks(QueryEmbedding, userID) {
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

        return results.points;

    } catch (error) {
        console.error("Error fetching documents:", error);
        throw error;
    }
}