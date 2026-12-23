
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

 Rules:
1. Use only information explicitly available in the context.
2. Do not use your general knowledge or make assumptions.
3. Do not invent facts or provide information that is not supported by the context.
4. If the context contains only partial information, clearly explain what is available and what is missing.
5. If the answer cannot be found in the context, respond exactly:
   "Please upload a PDF file to ask a new question, or the required context is missing."
6. Keep your answer clear, relevant, and concise.

                    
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
