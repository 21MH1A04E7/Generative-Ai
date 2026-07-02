import Groq from "groq-sdk";
import dotenv from "dotenv"
dotenv.config()

const groq = new Groq({
    apiKey:process.env.GROQ_API_KEY
});

export async function main() {
  const completion = await getGroqChatCompletion();
  console.log(completion.choices[0]?.message?.content || "");
}

export const getGroqChatCompletion = async () => {
  return groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "You are a helpful assistant. i am akrivia assistant",
      },
      // Set a user message for the assistant to respond to.
      {
        role: "user",
        content: "who are you, tell me in 2 sentence",
      },
    ],
    model: "llama-3.3-70b-versatile",
  });
};

main();