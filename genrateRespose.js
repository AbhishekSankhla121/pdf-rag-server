
import Groq from "groq-sdk";
import "dotenv/config";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

export async function generateResponse(query, context) {

    try {
        const completion = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",

            messages: [
                {
                    role: "system",
                    content: `You are a helpful AI assistant.
                    Answer the user's question using only the
                    provided context.

                    If the answer is not available in the context,
                    say you don't know.

                    along with answer always give the information about the file and parapgraph where answer exist

                   
                    Context:
                    ${context}`
                },
                {
                    role: "user",
                    content: query
                }
            ],

            temperature: 0.3
        });

        return completion.choices[0]?.message?.content;

    } catch (error) {
        console.error("Groq API Error:", error.message);
        throw error;
    }
}
