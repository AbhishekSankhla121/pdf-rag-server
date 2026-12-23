
import { env, pipeline } from "@huggingface/transformers";

// Vercel allows temporary writes inside /tmp
env.cacheDir = "/tmp/transformers-cache";

let extractorPromise;

async function getExtractor() {
    if (!extractorPromise) {
        extractorPromise = pipeline(
            "feature-extraction",
            "Xenova/all-MiniLM-L6-v2"
        ).catch((error) => {
            extractorPromise = null;
            throw error;
        });
    }

    return extractorPromise;
}

export async function createEmbeddings(chunks) {
    try {
        if (!chunks || chunks.length === 0) {
            throw new Error("No chunks provided for embedding");
        }

        const extractor = await getExtractor();

        const embedding = await extractor(chunks, {
            pooling: "mean",
            normalize: true
        });

        return embedding.tolist();

    } catch (error) {
        console.error("Error creating embeddings:", error);
        throw error;
    }
}
